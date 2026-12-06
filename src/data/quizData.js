import tools from './tools';

// Generate a pool of pre-test questions from all tools
const allQuizQuestions = tools.flatMap(tool =>
  tool.quizQuestions.map(q => ({ ...q, toolName: tool.name, toolId: tool.id }))
);

// Pre-test: 10 random questions
export const getPreTestQuestions = () => {
  const shuffled = [...allQuizQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 10);
};

// Post-test: 15 random questions
export const getPostTestQuestions = () => {
  const shuffled = [...allQuizQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 15);
};

// Additional standalone quiz questions for pre/post test variety
export const additionalQuestions = [
  {
    id: "general-q1",
    type: "multiple-choice",
    question: "APD apa yang WAJIB digunakan saat bekerja di bengkel otomotif?",
    options: ["Tidak perlu APD", "Kacamata pelindung, sarung tangan, dan sepatu keselamatan", "Hanya sarung tangan", "Hanya kacamata biasa"],
    correctAnswer: 1,
    explanation: "Di bengkel otomotif, minimal harus menggunakan kacamata pelindung untuk melindungi mata dari percikan dan debu, sarung tangan untuk melindungi tangan dari bahan kimia dan luka, dan sepatu keselamatan.",
    toolName: "Keselamatan Kerja",
    toolId: "general"
  },
  {
    id: "general-q2",
    type: "true-false",
    question: "Kunci pas boleh digunakan untuk memberikan torsi yang sangat tinggi dengan menambahkan pipa pada gagangnya.",
    correctAnswer: false,
    explanation: "Menambahkan pipa pada gagang kunci pas sangat berbahaya dan dapat menyebabkan kunci rusak atau patah, baut rusak, atau cedera serius pada pengguna.",
    toolName: "Keselamatan Alat",
    toolId: "general"
  },
  {
    id: "general-q3",
    type: "multiple-choice",
    question: "Apa yang harus dilakukan jika baut sangat berkarat dan sulit dilepas?",
    options: ["Paksa dengan kunci yang lebih panjang", "Semprotkan penetran (penetrating oil) dan tunggu beberapa menit", "Gunakan gerinda untuk memotong baut", "Biarkan saja"],
    correctAnswer: 1,
    explanation: "Cairan penetran seperti WD-40 akan meresap ke dalam ulir dan membantu memecah karat, sehingga baut lebih mudah dilepas tanpa merusak komponen.",
    toolName: "Teknik Pembukaan Baut",
    toolId: "general"
  },
  {
    id: "general-q4",
    type: "multiple-choice",
    question: "Berapa nilai standar torsi baut roda pada kendaraan penumpang umumnya?",
    options: ["10-20 Nm", "40-60 Nm", "80-120 Nm", "200-300 Nm"],
    correctAnswer: 2,
    explanation: "Baut roda kendaraan penumpang umumnya memerlukan torsi 80-120 Nm sesuai spesifikasi pabrikan. Torsi yang terlalu rendah dapat menyebabkan roda lepas, sedangkan torsi berlebih dapat merusak ulir.",
    toolName: "Torsi Baut Roda",
    toolId: "general"
  },
  {
    id: "general-q5",
    type: "multiple-choice",
    question: "Dalam sistem metrik, ukuran baut mengacu pada?",
    options: ["Panjang baut dalam cm", "Diameter batang baut dalam mm", "Berat baut dalam gram", "Kekerasan material baut"],
    correctAnswer: 1,
    explanation: "Ukuran baut metrik mengacu pada diameter batang baut (shank) dalam milimeter. Misalnya, baut M8 memiliki diameter batang 8mm.",
    toolName: "Standar Baut",
    toolId: "general"
  },
  {
    id: "general-q6",
    type: "true-false",
    question: "Impact socket dan socket biasa (chrome) dapat saling dipertukarkan saat menggunakan impact wrench.",
    correctAnswer: false,
    explanation: "Socket standar (chrome) tidak dirancang untuk gaya impak berulang. Menggunakannya pada impact wrench dapat menyebabkan socket retak atau pecah dengan bahaya tinggi. Selalu gunakan impact socket (berwarna hitam) pada impact wrench.",
    toolName: "Impact Socket",
    toolId: "general"
  },
  {
    id: "general-q7",
    type: "multiple-choice",
    question: "Apa hukum fisika yang menjadi dasar prinsip kerja dongkrak hidrolik?",
    options: ["Hukum Newton", "Hukum Pascal", "Hukum Archimedes", "Hukum Boyle"],
    correctAnswer: 1,
    explanation: "Dongkrak hidrolik bekerja berdasarkan Hukum Pascal yang menyatakan bahwa tekanan yang diberikan pada fluida dalam ruang tertutup diteruskan sama besar ke segala arah.",
    toolName: "Fisika Dongkrak",
    toolId: "general"
  },
  {
    id: "general-q8",
    type: "multiple-choice",
    question: "Urutan yang benar saat akan bekerja di bawah kendaraan adalah?",
    options: [
      "Langsung masuk ke bawah kendaraan",
      "Aktifkan rem tangan → Ganjal roda → Angkat dengan dongkrak → Pasang jack stand → Mulai bekerja",
      "Angkat dengan dongkrak → Mulai bekerja",
      "Pasang jack stand → Angkat dengan dongkrak → Mulai bekerja"
    ],
    correctAnswer: 1,
    explanation: "Prosedur keselamatan yang benar: aktifkan rem tangan, ganjal roda yang tidak diangkat, angkat dengan dongkrak di titik yang benar, pasang jack stand, baru mulai bekerja.",
    toolName: "Prosedur Keselamatan",
    toolId: "general"
  }
];

export const getAllQuizPool = () => {
  return [...allQuizQuestions, ...additionalQuestions];
};

export const getPreTestQuestionsEnhanced = () => {
  const pool = getAllQuizPool();
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 10);
};

export const getPostTestQuestionsEnhanced = () => {
  const pool = getAllQuizPool();
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 15);
};

export const calculateGrade = (percentage) => {
  if (percentage >= 90) return { grade: 'A', label: 'Sangat Baik', color: '#16A34A' };
  if (percentage >= 80) return { grade: 'B', label: 'Baik', color: '#2563EB' };
  if (percentage >= 70) return { grade: 'C', label: 'Cukup', color: '#F59E0B' };
  if (percentage >= 60) return { grade: 'D', label: 'Perlu Perbaikan', color: '#F97316' };
  return { grade: 'E', label: 'Tidak Lulus', color: '#DC2626' };
};

export default allQuizQuestions;
