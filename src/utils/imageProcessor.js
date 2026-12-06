// Cache hasil auto-crop di memori agar render sangat cepat tanpa hitung ulang
const cropCache = new Map();

export const DEFAULT_IMAGE_CONFIG = {
  autoCrop: false,
  tolerance: 28,
  fit: 'contain', // 'contain' | 'cover'
  scale: 100,     // 50 - 220 (%)
  posX: 50,       // 0 - 100 (%)
  posY: 50,       // 0 - 100 (%)
  padding: 10,    // 0 - 40 (px)
  bg: '#ffffff',  // '#ffffff' | 'subtle' | '#0f172a' | 'transparent'
};

/**
 * Menghilangkan ruang kosong (putih / studio abu-abu terang / transparan) di sekeliling objek alat.
 * Menggunakan perbandingan gradien tepi sehingga tetap akurat meskipun foto studio memiliki vignette halus.
 */
export const autoCropWhitespace = (src, tolerance = 28, marginRatio = 0.04) => {
  if (!src) return Promise.resolve(src);
  const cacheKey = `${src}::${tolerance}::${marginRatio}`;
  if (cropCache.has(cacheKey)) {
    return Promise.resolve(cropCache.get(cacheKey));
  }

  return new Promise((resolve) => {
    const img = new Image();
    if (/^https?:\/\//i.test(src)) {
      img.crossOrigin = 'anonymous';
    }

    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        if (!w || !h) {
          resolve(src);
          return;
        }

        // Gunakan resolusi analisis maks 700px agar sangat cepat lalu petakan kembali ke ukuran asli
        const maxAnalysis = 700;
        const ratio = Math.min(1, maxAnalysis / Math.max(w, h));
        const aw = Math.max(1, Math.round(w * ratio));
        const ah = Math.max(1, Math.round(h * ratio));

        const analysisCanvas = document.createElement('canvas');
        analysisCanvas.width = aw;
        analysisCanvas.height = ah;
        const actx = analysisCanvas.getContext('2d', { willReadFrequently: true });
        actx.drawImage(img, 0, 0, aw, ah);

        const { data } = actx.getImageData(0, 0, aw, ah);

        const getPixel = (x, y) => {
          const i = (y * aw + x) * 4;
          return [data[i], data[i + 1], data[i + 2], data[i + 3]];
        };

        // Ambil referensi warna tepi kiri & kanan pada setiap baris (mengatasi gradien studio vertikal/vignette)
        const rowBgLeft = new Array(ah);
        const rowBgRight = new Array(ah);
        for (let y = 0; y < ah; y++) {
          rowBgLeft[y] = getPixel(0, y);
          rowBgRight[y] = getPixel(aw - 1, y);
        }

        const colBgTop = new Array(aw);
        const colBgBottom = new Array(aw);
        for (let x = 0; x < aw; x++) {
          colBgTop[x] = getPixel(x, 0);
          colBgBottom[x] = getPixel(x, ah - 1);
        }

        const thr = Math.max(8, Number(tolerance) || 28) * 2.4;

        const isForeground = (x, y) => {
          const [r, g, b, a] = getPixel(x, y);
          if (a < 20) return false;

          // Interpolasi estimasi warna latar belakang lokal dari 4 tepi
          const tx = x / Math.max(1, aw - 1);
          const ty = y / Math.max(1, ah - 1);

          const bgL = rowBgLeft[y];
          const bgR = rowBgRight[y];
          const bgT = colBgTop[x];
          const bgB = colBgBottom[x];

          // Jika piksel tepi juga transparan, anggap latar putih jika tidak transparan
          if (bgL[3] < 20 && bgR[3] < 20 && bgT[3] < 20 && bgB[3] < 20) {
            return a >= 25;
          }

          const estR = ((1 - tx) * bgL[0] + tx * bgR[0] + (1 - ty) * bgT[0] + ty * bgB[0]) * 0.5;
          const estG = ((1 - tx) * bgL[1] + tx * bgR[1] + (1 - ty) * bgT[1] + ty * bgB[1]) * 0.5;
          const estB = ((1 - tx) * bgL[2] + tx * bgR[2] + (1 - ty) * bgT[2] + ty * bgB[2]) * 0.5;

          const diff = Math.abs(r - estR) + Math.abs(g - estG) + Math.abs(b - estB);
          return diff > thr;
        };

        let minX = aw;
        let minY = ah;
        let maxX = -1;
        let maxY = -1;

        for (let y = 1; y < ah - 1; y++) {
          for (let x = 1; x < aw - 1; x++) {
            if (isForeground(x, y)) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        // Jika tidak ditemukan batas yang masuk akal, kembalikan gambar asli
        if (maxX <= minX + 4 || maxY <= minY + 4) {
          cropCache.set(cacheKey, src);
          resolve(src);
          return;
        }

        // Petakan kembali ke resolusi asli + tambahkan sedikit margin ruang bernapas
        const origMinX = Math.round(minX / ratio);
        const origMinY = Math.round(minY / ratio);
        const origMaxX = Math.round(maxX / ratio);
        const origMaxY = Math.round(maxY / ratio);

        const boxW = origMaxX - origMinX;
        const boxH = origMaxY - origMinY;
        const padX = Math.round(boxW * marginRatio);
        const padY = Math.round(boxH * marginRatio);

        const sx = Math.max(0, origMinX - padX);
        const sy = Math.max(0, origMinY - padY);
        const sw = Math.min(w - sx, boxW + padX * 2);
        const sh = Math.min(h - sy, boxH + padY * 2);

        // Batasi output maks 1000px agar ringan disimpan di localStorage/SQL bila di-bake
        const maxOut = 1000;
        const outRatio = Math.min(1, maxOut / Math.max(sw, sh));
        const outW = Math.max(1, Math.round(sw * outRatio));
        const outH = Math.max(1, Math.round(sh * outRatio));

        const outCanvas = document.createElement('canvas');
        outCanvas.width = outW;
        outCanvas.height = outH;
        const octx = outCanvas.getContext('2d');
        octx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);

        const isPng = src.toLowerCase().endsWith('.png') || src.startsWith('data:image/png');
        const resultDataUrl = outCanvas.toDataURL(isPng ? 'image/png' : 'image/jpeg', 0.92);
        cropCache.set(cacheKey, resultDataUrl);
        resolve(resultDataUrl);
      } catch {
        resolve(src);
      }
    };

    img.onerror = () => resolve(src);
    img.src = src;
  });
};

/**
 * Membaca file upload gambar dari komputer pengguna dan mengubahnya ke Data URL teroptimasi.
 */
export const readAndCompressImageFile = (file, maxDim = 1100) => {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('File kosong'));
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const rawUrl = String(ev.target?.result || '');
      const img = new Image();
      img.onload = () => {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        const scale = Math.min(1, maxDim / Math.max(w, h));
        const cw = Math.max(1, Math.round(w * scale));
        const ch = Math.max(1, Math.round(h * scale));
        const canvas = document.createElement('canvas');
        canvas.width = cw;
        canvas.height = ch;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, cw, ch);
        const isPng = file.type === 'image/png';
        resolve(canvas.toDataURL(isPng ? 'image/png' : 'image/jpeg', 0.9));
      };
      img.onerror = () => resolve(rawUrl);
      img.src = rawUrl;
    };
    reader.onerror = () => reject(new Error('Gagal membaca file gambar'));
    reader.readAsDataURL(file);
  });
};

