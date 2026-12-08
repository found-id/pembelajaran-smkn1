import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  CheckCircle2, XCircle, ArrowRight, ArrowLeft, RotateCcw,
  Clock, Flag, Award, Printer, PlayCircle, ClipboardCheck, Settings2
} from 'lucide-react';
import { calculateGrade } from '../data/quizData';
import { useApp } from '../context/AppContext';
import Breadcrumb from '../components/Breadcrumb';
import { calculateNGain, shuffleArray } from '../utils/helpers';
import { sqlApiRequest } from '../lib/sqlClient';

const TestPage = ({ mode = 'pre' }) => {
  const navigate = useNavigate();
  const {
    quizPool,
    appSettings,
    progress,
    userProfile,
    isTeacherRole,
    savePreTestScore,
    savePostTestScore,
    askConfirm,
  } = useApp();

  const isPreTest = mode === 'pre';
  const title = isPreTest ? 'Pre-Test Diagnostik' : 'Post-Test Evaluasi Kompetensi';
  const kkm = appSettings.kkm ?? 75;
  const questionCount = Math.min(
    quizPool.length,
    isPreTest ? (appSettings.preTestCount || 10) : (appSettings.postTestCount || 15)
  );
  const durationMinutes = isPreTest
    ? (appSettings.preTestMinutes || 10)
    : (appSettings.postTestMinutes || 15);

  const [phase, setPhase] = useState('intro'); // intro | test | result
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [timeLeft, setTimeLeft] = useState(durationMinutes * 60);
  const [showReview, setShowReview] = useState(true);
  const sessionKeyRef = useRef('');

  const sendHeartbeat = useCallback((examQuestions, currentAnswers, curIdx, status = 'in_progress') => {
    if (!sessionKeyRef.current || !examQuestions?.length) return;
    let curScore = 0;
    examQuestions.forEach((q, idx) => {
      if (currentAnswers[idx] === q.correctAnswer) curScore++;
    });
    const answeredCount = Object.keys(currentAnswers).length;
    const pct = Math.round((curScore / Math.max(1, examQuestions.length)) * 100);

    sqlApiRequest('heartbeat_attempt', {
      method: 'POST',
      body: {
        session_key: sessionKeyRef.current,
        student_name: userProfile.name || 'Peserta Didik',
        student_class: userProfile.kelas || '',
        student_nis: userProfile.nisNip || '',
        exam_mode: mode,
        current_index: curIdx,
        answered_count: answeredCount,
        total_questions: examQuestions.length,
        current_score: curScore,
        percentage: pct,
        status,
      },
    }).catch(() => {});
  }, [mode, userProfile.kelas, userProfile.name, userProfile.nisNip]);

  // Reset to intro if user switches between /pre-test and /post-test routes
  useEffect(() => {
    setPhase('intro');
    setQuestions([]);
    setAnswers({});
    setFlagged({});
    setCurrent(0);
  }, [mode]);

  const finishExam = useCallback((finalAnswers, examQuestions) => {
    let score = 0;
    examQuestions.forEach((q, idx) => {
      if (finalAnswers[idx] === q.correctAnswer) score++;
    });
    sendHeartbeat(examQuestions, finalAnswers, examQuestions.length, 'finished');
    if (isPreTest) savePreTestScore(score, examQuestions.length, finalAnswers);
    else savePostTestScore(score, examQuestions.length, finalAnswers);
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [isPreTest, savePreTestScore, savePostTestScore, sendHeartbeat]);

  useEffect(() => {
    if (phase !== 'test') return;
    if (timeLeft <= 0) {
      finishExam(answers, questions);
      return;
    }
    const timer = setTimeout(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [phase, timeLeft, answers, questions, finishExam]);

  const startTest = () => {
    const qs = shuffleArray(quizPool).slice(0, Math.max(1, questionCount));
    sessionKeyRef.current = `${mode}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setQuestions(qs);
    setAnswers({});
    setFlagged({});
    setCurrent(0);
    setTimeLeft(durationMinutes * 60);
    setPhase('test');
    sendHeartbeat(qs, {}, 0, 'in_progress');
  };

  const handleSelect = (val) => {
    setAnswers((prev) => {
      const next = { ...prev, [current]: val };
      sendHeartbeat(questions, next, current, 'in_progress');
      return next;
    });
  };

  const toggleFlag = () => {
    setFlagged((prev) => ({ ...prev, [current]: !prev[current] }));
  };

  const handleRequestSubmit = async () => {
    const answeredCount = Object.keys(answers).length;
    const unanswered = questions.length - answeredCount;
    const ok = await askConfirm({
      title: 'Kumpulkan Lembar Jawaban?',
      message:
        unanswered > 0
          ? `Terdapat ${unanswered} soal yang belum dijawab. Yakin ingin mengumpulkan jawaban dan melihat nilai akhir sekarang?`
          : `Seluruh ${questions.length} soal telah dijawab. Kumpulkan dan hitung nilai akhir sekarang?`,
      okLabel: 'Ya, Kumpulkan Jawaban',
      cancelLabel: 'Periksa Kembali',
    });
    if (ok) {
      finishExam(answers, questions);
    }
  };

  const formatTime = (s) =>
    `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  const prevRecord = isPreTest ? progress.preTestScore : progress.postTestScore;

  // ==================== INTRO PHASE ====================
  if (phase === 'intro') {
    return (
      <div className="max-w-4xl mx-auto">
        <Breadcrumb items={[{ label: title, to: isPreTest ? '/pre-test' : '/post-test' }]} />

        <div className="panel anim-fade-up">
          <div className="panel-header">
            <div className="flex items-center gap-2">
              <span className="badge badge-accent">CBT Evaluasi SMK</span>
              <h3>{title}</h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="badge badge-success">KKM Standar ≥ {kkm}</span>
              {isTeacherRole && (
                <Link to="/admin?section=cbt" className="btn btn-sm">
                  <Settings2 size={13} /> Atur Soal CBT
                </Link>
              )}
            </div>
          </div>

          <div className="panel-body p-6 sm:p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 mb-6 border-b" style={{ borderColor: 'var(--border-light)' }}>
              <div>
                <h1 className="text-[22px] font-extrabold mb-1.5" style={{ color: 'var(--text-main)' }}>
                  {title} Teknik Otomotif
                </h1>
                <p className="text-[13.5px] max-w-2xl leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                  {isPreTest
                    ? 'Asesmen diagnostik awal untuk memetakan tingkat penguasaan dasar peserta didik terhadap peralatan bengkel, alat ukur presisi, dan K3LH sebelum memulai kegiatan belajar.'
                    : 'Evaluasi sumatif akhir mencakup seluruh kategori peralatan otomotif, K3LH, dan SOP penggunaan untuk menentukan ketuntasan kompetensi peserta didik.'}
                </p>
              </div>
              {prevRecord && (
                <div
                  className="p-3.5 rounded-[12px] border text-center shrink-0 min-w-[140px]"
                  style={{ background: 'var(--accent-light)', borderColor: 'var(--accent-border)' }}
                >
                  <span className="block text-[11px] font-bold uppercase" style={{ color: 'var(--text-muted)' }}>
                    Skor Terakhir
                  </span>
                  <strong className="block text-[24px] font-extrabold tabular" style={{ color: 'var(--accent-hover)' }}>
                    {prevRecord.percentage}%
                  </strong>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {[
                { label: 'Jumlah Butir Soal', val: `${questionCount} Soal` },
                { label: 'Durasi Pengerjaan', val: `${durationMinutes} Menit` },
                { label: 'Tipe Evaluasi', val: 'PG & Benar/Salah' },
                { label: 'Batas Ketuntasan', val: `${kkm}% (Tuntas)` },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-[11px] border"
                  style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-light)' }}
                >
                  <span className="block text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                    {stat.label}
                  </span>
                  <strong className="block text-[15px] font-extrabold mt-0.5 tabular" style={{ color: 'var(--text-main)' }}>
                    {stat.val}
                  </strong>
                </div>
              ))}
            </div>

            <div
              className="p-4 rounded-[11px] border mb-6 text-[12.8px] space-y-1"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
            >
              <strong className="block mb-1" style={{ color: 'var(--text-main)' }}>
                Petunjuk Pengerjaan CBT:
              </strong>
              <div>1. Soal diacak otomatis dari total {quizPool.length} butir soal aktif di bank soal sistem.</div>
              <div>2. Anda bebas berpindah nomor soal melalui panel Navigasi Soal di sebelah kanan dan menandai soal Ragu-ragu.</div>
              <div>3. Tekan tombol <strong>Selesai &amp; Kumpulkan</strong> kapan saja untuk melihat nilai akhir, Grade, dan pembahasan koreksi lengkap.</div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                Peserta: <strong style={{ color: 'var(--text-main)' }}>{userProfile.name}</strong> ({userProfile.kelas})
              </div>
              <button type="button" onClick={startTest} className="btn btn-lg btn-primary">
                <PlayCircle size={17} /> Mulai Kerjakan {isPreTest ? 'Pre-Test' : 'Post-Test'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== RESULT & CORRECTION PHASE ====================
  if (phase === 'result') {
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) correctCount++;
    });
    const pct = Math.round((correctCount / Math.max(1, questions.length)) * 100);
    const gradeInfo = calculateGrade(pct);
    const passed = pct >= kkm;

    const prePct = isPreTest ? pct : progress.preTestScore?.percentage;
    const postPct = !isPreTest ? pct : progress.postTestScore?.percentage;
    const nGain = calculateNGain(prePct, postPct);

    return (
      <div className="max-w-5xl mx-auto space-y-5">
        <Breadcrumb items={[{ label: `Hasil ${title}`, to: isPreTest ? '/pre-test' : '/post-test' }]} />

        <div className="panel anim-fade-up">
          <div className="panel-header">
            <div>
              <h3>Kartu Hasil &amp; Koreksi Evaluasi — {title}</h3>
              <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                {userProfile.name} • {userProfile.kelas} • {userProfile.school || appSettings.schoolName}
              </span>
            </div>
            <div className="no-print flex flex-wrap items-center gap-2">
              <button type="button" onClick={() => window.print()} className="btn btn-sm">
                <Printer size={13} /> Cetak Hasil
              </button>
              <button type="button" onClick={startTest} className="btn btn-sm">
                <RotateCcw size={13} /> Ulangi Ujian
              </button>
              <button type="button" onClick={() => navigate('/progres')} className="btn btn-sm btn-primary">
                Buka Rapor <ArrowRight size={13} />
              </button>
            </div>
          </div>

          <div className="panel-body">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-5">
              <div
                className="p-5 rounded-[14px] border text-center md:col-span-1 flex flex-col justify-center"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="text-[44px] font-extrabold tabular leading-none" style={{ color: gradeInfo.color }}>
                  {pct}%
                </div>
                <div className="text-[15px] font-extrabold mt-2" style={{ color: 'var(--text-main)' }}>
                  Grade {gradeInfo.grade} ({gradeInfo.label})
                </div>
                <div className="mt-2">
                  <span className={`badge ${passed ? 'badge-success' : 'badge-warning'}`}>
                    {passed ? `TUNTAS (≥ KKM ${kkm})` : `PERLU REMEDIAL (< ${kkm})`}
                  </span>
                </div>
              </div>

              <div className="md:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="kpi-card">
                  <div className="kpi-card-head"><span>Jawaban Benar</span></div>
                  <div className="kpi-card-val tabular" style={{ color: 'var(--k3-green)' }}>{correctCount}</div>
                  <div className="kpi-card-foot">Dari {questions.length} butir soal</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-card-head"><span>Salah / Tidak Dijawab</span></div>
                  <div className="kpi-card-val tabular" style={{ color: 'var(--k3-red)' }}>{questions.length - correctCount}</div>
                  <div className="kpi-card-foot">Lihat koreksi di bawah</div>
                </div>
                <div className="kpi-card col-span-2 sm:col-span-1">
                  <div className="kpi-card-head">
                    <span>Indeks N-Gain</span>
                    <Award size={14} style={{ color: 'var(--accent)' }} />
                  </div>
                  <div className="kpi-card-val tabular">
                    {nGain ? nGain.score : '—'}
                  </div>
                  <div className="kpi-card-foot">
                    {nGain ? (
                      <span className={`badge ${nGain.tone}`}>Peningkatan {nGain.category}</span>
                    ) : (
                      <span>Butuh skor Pre &amp; Post Test</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="no-print p-4 rounded-[12px] border flex flex-wrap items-center justify-between gap-3"
              style={{ background: 'var(--accent-light)', borderColor: 'var(--accent-border)' }}
            >
              <div className="text-[13px]" style={{ color: 'var(--text-main)' }}>
                {isPreTest ? (
                  <>
                    <strong>Langkah Selanjutnya:</strong> Pelajari modul peralatan otomotif dan laksanakan LKPD sebelum mengikuti Post-Test akhir.
                  </>
                ) : (
                  <>
                    <strong>Evaluasi Selesai!</strong> Hasil Post-Test telah tercatat otomatis pada Rapor Capaian Kompetensi Anda.
                  </>
                )}
              </div>
              <Link to={isPreTest ? '/' : '/progres'} className="btn btn-sm btn-primary">
                {isPreTest ? 'Mulai Pelajari Materi' : 'Lihat Rapor Lengkap'} <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>

        {/* Detailed Question-by-Question Correction */}
        <div className="panel">
          <div className="panel-header">
            <h3>Koreksi &amp; Pembahasan Setiap Butir Soal ({questions.length} Soal)</h3>
            <button
              type="button"
              onClick={() => setShowReview((prev) => !prev)}
              className="no-print btn btn-sm"
            >
              {showReview ? 'Sembunyikan Pembahasan' : 'Tampilkan Pembahasan'}
            </button>
          </div>
          {showReview && (
            <div className="panel-body space-y-3">
              {questions.map((item, idx) => {
                const userAns = answers[idx];
                const isCorrect = userAns === item.correctAnswer;
                const formatAns = (qObj, val) => {
                  if (val === undefined) return 'Tidak dijawab (Kosong)';
                  if (qObj.type === 'true-false') return val ? 'BENAR' : 'SALAH';
                  const letter = String.fromCharCode(65 + Number(val));
                  return `${letter}. ${qObj.options?.[val] ?? String(val)}`;
                };

                return (
                  <div
                    key={idx}
                    className="p-4 rounded-[12px] border"
                    style={{
                      background: isCorrect ? 'var(--k3-green-soft)' : 'var(--k3-red-soft)',
                      borderColor: isCorrect ? 'rgba(16,185,129,0.35)' : 'rgba(239,68,68,0.35)',
                    }}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-start gap-2.5">
                        {isCorrect ? (
                          <CheckCircle2 size={16} style={{ color: 'var(--k3-green-text)' }} className="shrink-0 mt-0.5" />
                        ) : (
                          <XCircle size={16} style={{ color: 'var(--k3-red-text)' }} className="shrink-0 mt-0.5" />
                        )}
                        <strong className="text-[13.5px]" style={{ color: 'var(--text-main)' }}>
                          <span className="tabular mr-1.5">{idx + 1}.</span>
                          {item.question}
                        </strong>
                      </div>
                      <span className={`badge shrink-0 ${isCorrect ? 'badge-success' : 'badge-danger'}`}>
                        {isCorrect ? 'Benar' : 'Salah'}
                      </span>
                    </div>

                    <div className="pl-6 space-y-1 text-[12.5px]">
                      <div>
                        <span style={{ color: 'var(--text-muted)' }}>Jawaban Anda: </span>
                        <strong style={{ color: isCorrect ? 'var(--k3-green-text)' : 'var(--k3-red-text)' }}>
                          {formatAns(item, userAns)}
                        </strong>
                      </div>
                      {!isCorrect && (
                        <div>
                          <span style={{ color: 'var(--text-muted)' }}>Kunci Jawaban Benar: </span>
                          <strong style={{ color: 'var(--k3-green-text)' }}>
                            {formatAns(item, item.correctAnswer)}
                          </strong>
                        </div>
                      )}
                      {item.explanation && (
                        <p className="pt-1 m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          <strong>Pembahasan:</strong> {item.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==================== ACTIVE CBT TEST PHASE ====================
  const q = questions[current];
  const selected = answers[current];
  const answeredCount = Object.keys(answers).length;
  const pctDone = Math.round((answeredCount / Math.max(1, questions.length)) * 100);

  return (
    <div className="max-w-6xl mx-auto space-y-4">
      {/* Top Progress Strip */}
      <div className="panel px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <strong className="text-[13.5px]">{title}</strong>
          <span className="badge badge-info tabular">{answeredCount} dari {questions.length} Terjawab ({pctDone}%)</span>
        </div>
        <div className="w-full sm:w-56 h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-subtle)' }}>
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${pctDone}%`, background: 'var(--k3-green)' }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 panel">
          <div className="panel-header">
            <div className="flex items-center gap-2">
              <span className="badge badge-accent tabular">
                Soal No. {current + 1} / {questions.length}
              </span>
              {q?.toolName && <span className="badge badge-neutral">{q.toolName}</span>}
            </div>
            <span className="text-[12px] font-semibold" style={{ color: 'var(--text-muted)' }}>
              {q?.type === 'multiple-choice' ? 'Pilihan Ganda' : 'Pernyataan Benar / Salah'}
            </span>
          </div>

          <div className="panel-body space-y-5">
            {q && (
              <>
                <p className="text-[15.5px] font-bold leading-relaxed m-0" style={{ color: 'var(--text-main)' }}>
                  {q.question}
                </p>

                {q.type === 'multiple-choice' && (
                  <div className="space-y-2.5">
                    {(q.options || []).map((opt, idx) => {
                      const isSel = selected === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSelect(idx)}
                          className="w-full text-left p-3.5 rounded-[11px] border flex items-center gap-3 transition-all cursor-pointer"
                          style={{
                            background: isSel ? 'var(--accent-light)' : 'var(--bg-surface)',
                            borderColor: isSel ? 'var(--accent)' : 'var(--border-subtle)',
                          }}
                        >
                          <span
                            className="w-7 h-7 rounded-full text-[12px] font-extrabold flex items-center justify-center shrink-0 border tabular"
                            style={{
                              background: isSel ? 'var(--accent)' : 'var(--bg-subtle)',
                              borderColor: isSel ? 'var(--accent)' : 'var(--border-strong)',
                              color: isSel ? '#fff' : 'var(--text-secondary)',
                            }}
                          >
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="text-[13.8px] font-medium" style={{ color: 'var(--text-main)' }}>
                            {opt}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {q.type === 'true-false' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { label: 'BENAR (Sesuai Standar Teknik)', value: true },
                      { label: 'SALAH (Tidak Tepat / Berbahaya)', value: false },
                    ].map(({ label, value }) => {
                      const isSel = selected === value;
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => handleSelect(value)}
                          className="p-4 rounded-[11px] border text-[13.5px] font-bold text-center transition-all cursor-pointer"
                          style={{
                            background: isSel ? 'var(--accent-light)' : 'var(--bg-surface)',
                            borderColor: isSel ? 'var(--accent)' : 'var(--border-subtle)',
                            color: isSel ? 'var(--accent-hover)' : 'var(--text-main)',
                          }}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            <div
              className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t"
              style={{ borderColor: 'var(--border-light)' }}
            >
              <button
                type="button"
                disabled={current === 0}
                onClick={() => setCurrent((p) => Math.max(0, p - 1))}
                className="btn"
              >
                <ArrowLeft size={14} /> Sebelumnya
              </button>

              <button
                type="button"
                onClick={toggleFlag}
                className="btn"
                style={
                  flagged[current]
                    ? { background: 'var(--k3-amber-soft)', borderColor: 'var(--k3-amber)', color: 'var(--k3-amber-text)' }
                    : {}
                }
              >
                <Flag size={14} />
                <span>{flagged[current] ? 'Ditandai Ragu-ragu' : 'Ragu-ragu'}</span>
              </button>

              {current < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrent((p) => p + 1)}
                  className="btn btn-primary"
                >
                  Soal Berikutnya <ArrowRight size={14} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRequestSubmit}
                  className="btn btn-primary"
                >
                  <ClipboardCheck size={15} /> Kumpulkan Jawaban
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Timer & Question Navigator */}
        <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-[105px]">
          <div className="panel">
            <div className="panel-body flex items-center justify-between">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Sisa Waktu Ujian
                </span>
                <strong
                  className="text-[26px] font-extrabold tabular"
                  style={{ color: timeLeft < 60 ? 'var(--k3-red)' : 'var(--text-main)' }}
                >
                  {formatTime(timeLeft)}
                </strong>
              </div>
              <div
                className="w-11 h-11 rounded-[11px] flex items-center justify-center"
                style={{
                  background: timeLeft < 60 ? 'var(--k3-red-soft)' : 'var(--accent-light)',
                  color: timeLeft < 60 ? 'var(--k3-red-text)' : 'var(--accent-hover)',
                }}
              >
                <Clock size={20} />
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h3>Navigasi Nomor Soal</h3>
              <span className="tabular text-[12px] font-bold" style={{ color: 'var(--text-muted)' }}>
                {answeredCount}/{questions.length}
              </span>
            </div>
            <div className="panel-body">
              <div className="grid grid-cols-5 gap-2 mb-4">
                {questions.map((_, idx) => {
                  const isCur = idx === current;
                  const isAns = answers[idx] !== undefined;
                  const isFlg = !!flagged[idx];

                  let bg = 'var(--bg-subtle)';
                  let color = 'var(--text-secondary)';
                  let border = 'var(--border-subtle)';

                  if (isFlg) {
                    bg = 'var(--k3-amber-soft)';
                    color = 'var(--k3-amber-text)';
                    border = 'var(--k3-amber)';
                  } else if (isAns) {
                    bg = 'var(--k3-green-soft)';
                    color = 'var(--k3-green-text)';
                    border = 'var(--k3-green)';
                  }
                  if (isCur) {
                    border = 'var(--accent)';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrent(idx)}
                      className="h-9 rounded-[8px] border font-bold text-[12.5px] tabular cursor-pointer transition-transform hover:scale-105"
                      style={{
                        background: bg,
                        color,
                        borderColor: border,
                        boxShadow: isCur ? '0 0 0 2px var(--accent-glow)' : 'none',
                      }}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-3 text-[11px] mb-4" style={{ color: 'var(--text-muted)' }}>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ background: 'var(--k3-green)' }} /> Dijawab
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ background: 'var(--k3-amber)' }} /> Ragu-ragu
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm border" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-strong)' }} /> Kosong
                </span>
              </div>

              <button
                type="button"
                onClick={handleRequestSubmit}
                className="btn btn-primary w-full"
              >
                <ClipboardCheck size={15} /> Selesai &amp; Kumpulkan
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export const PreTestPage = () => <TestPage mode="pre" />;
export const PostTestPage = () => <TestPage mode="post" />;
export default TestPage;
