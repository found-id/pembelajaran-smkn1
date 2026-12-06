import { useState } from 'react';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Award } from 'lucide-react';
import { shuffleArray } from '../utils/helpers';
import { calculateGrade } from '../data/quizData';

const QuizSection = ({ questions: rawQuestions = [], onComplete }) => {
  const [questions] = useState(() => shuffleArray(rawQuestions).slice(0, Math.min(rawQuestions.length, 5)));
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showResult, setShowResult] = useState(false);

  if (questions.length === 0) return null;

  const q = questions[current];
  const selected = answers[current];
  const isAnswered = selected !== undefined;

  const handleSelect = (val) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [current]: val }));
  };

  const handleSubmit = () => {
    if (!isAnswered) return;
    setSubmitted(true);
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent((prev) => prev + 1);
      setSubmitted(false);
    } else {
      let score = 0;
      questions.forEach((question, idx) => {
        if (answers[idx] === question.correctAnswer) score++;
      });
      setShowResult(true);
      if (onComplete) onComplete(score, questions.length);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrent(0);
    setSubmitted(false);
    setShowResult(false);
  };

  if (showResult) {
    const correct = questions.filter((question, i) => answers[i] === question.correctAnswer).length;
    const pct = Math.round((correct / questions.length) * 100);
    const grade = calculateGrade(pct);

    return (
      <div className="panel">
        <div className="panel-body text-center py-8">
          <div
            className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center"
            style={{ background: 'var(--accent-light)', color: 'var(--accent-hover)' }}
          >
            <Award size={26} />
          </div>
          <div className="text-[36px] font-extrabold tabular leading-none mb-1" style={{ color: grade.color }}>
            {pct}%
          </div>
          <div className="text-[14px] font-bold mb-1" style={{ color: 'var(--text-main)' }}>
            Predikat {grade.grade} — {grade.label}
          </div>
          <p className="text-[12.5px] mb-5" style={{ color: 'var(--text-muted)' }}>
            Anda menjawab benar <strong className="tabular">{correct}</strong> dari <strong className="tabular">{questions.length}</strong> soal evaluasi materi ini.
          </p>

          <div className="max-w-xs mx-auto h-2 rounded-full overflow-hidden mb-6" style={{ background: 'var(--bg-subtle)' }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${pct}%`, background: grade.color }}
            />
          </div>

          <button type="button" onClick={handleReset} className="btn">
            <RotateCcw size={14} /> Ulangi Kuis Materi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="flex items-center gap-2">
          <span className="badge badge-accent">Evaluasi Mandiri</span>
          <h3>Uji Pemahaman Alat</h3>
        </div>
        <span className="tabular font-bold text-[12px]" style={{ color: 'var(--text-muted)' }}>
          Soal {current + 1} / {questions.length}
        </span>
      </div>

      {/* Progress strip */}
      <div className="h-1 w-full" style={{ background: 'var(--bg-subtle)' }}>
        <div
          className="h-full transition-all duration-300"
          style={{
            width: `${((current + (submitted ? 1 : 0)) / questions.length) * 100}%`,
            background: 'var(--accent)',
          }}
        />
      </div>

      <div className="panel-body space-y-4">
        <div className="flex items-center gap-2">
          <span className="badge badge-neutral">
            {q.type === 'multiple-choice' ? 'Pilihan Ganda' : 'Benar / Salah'}
          </span>
        </div>

        <p className="text-[14.5px] font-bold leading-relaxed" style={{ color: 'var(--text-main)' }}>
          {q.question}
        </p>

        {q.type === 'multiple-choice' && (
          <div className="space-y-2">
            {q.options.map((opt, idx) => {
              const isSel = selected === idx;
              const isCorr = idx === q.correctAnswer;

              let borderColor = 'var(--border-subtle)';
              let bg = 'var(--bg-surface)';
              if (submitted) {
                if (isCorr) {
                  borderColor = 'var(--k3-green)';
                  bg = 'var(--k3-green-soft)';
                } else if (isSel && !isCorr) {
                  borderColor = 'var(--k3-red)';
                  bg = 'var(--k3-red-soft)';
                }
              } else if (isSel) {
                borderColor = 'var(--accent)';
                bg = 'var(--accent-light)';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={submitted}
                  onClick={() => handleSelect(idx)}
                  className="w-full text-left px-4 py-3 rounded-[10px] border flex items-center gap-3 transition-all cursor-pointer disabled:cursor-default"
                  style={{ borderColor, background: bg }}
                >
                  <span
                    className="w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 border tabular"
                    style={{
                      background: isSel ? 'var(--accent)' : 'var(--bg-subtle)',
                      borderColor: isSel ? 'var(--accent)' : 'var(--border-strong)',
                      color: isSel ? '#fff' : 'var(--text-secondary)',
                    }}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1 text-[13.5px] font-medium" style={{ color: 'var(--text-main)' }}>
                    {opt}
                  </span>
                  {submitted && isCorr && <CheckCircle2 size={16} style={{ color: 'var(--k3-green)' }} />}
                  {submitted && isSel && !isCorr && <XCircle size={16} style={{ color: 'var(--k3-red)' }} />}
                </button>
              );
            })}
          </div>
        )}

        {q.type === 'true-false' && (
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Benar (Sesuai SOP)', value: true },
              { label: 'Salah (Tidak Sesuai)', value: false },
            ].map(({ label, value }) => {
              const isSel = selected === value;
              const isCorr = value === q.correctAnswer;
              let borderColor = 'var(--border-subtle)';
              let bg = 'var(--bg-surface)';
              if (submitted) {
                if (isCorr) {
                  borderColor = 'var(--k3-green)';
                  bg = 'var(--k3-green-soft)';
                } else if (isSel && !isCorr) {
                  borderColor = 'var(--k3-red)';
                  bg = 'var(--k3-red-soft)';
                }
              } else if (isSel) {
                borderColor = 'var(--accent)';
                bg = 'var(--accent-light)';
              }

              return (
                <button
                  key={label}
                  type="button"
                  disabled={submitted}
                  onClick={() => handleSelect(value)}
                  className="px-4 py-3 rounded-[10px] border text-[13.5px] font-bold text-center transition-all cursor-pointer disabled:cursor-default"
                  style={{ borderColor, background: bg, color: 'var(--text-main)' }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        {submitted && q.explanation && (
          <div
            className="p-3.5 rounded-[10px] border text-[12.8px] leading-relaxed"
            style={{
              background: selected === q.correctAnswer ? 'var(--k3-green-soft)' : 'var(--k3-amber-soft)',
              borderColor: selected === q.correctAnswer ? 'var(--k3-green)' : 'var(--k3-amber)',
              color: 'var(--text-main)',
            }}
          >
            <strong className="block mb-1">
              {selected === q.correctAnswer ? 'Jawaban Tepat!' : 'Pembahasan Teknis:'}
            </strong>
            {q.explanation}
          </div>
        )}

        <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: 'var(--border-light)' }}>
          <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
            Pilih jawaban lalu klik Konfirmasi
          </span>
          {!submitted ? (
            <button
              type="button"
              disabled={!isAnswered}
              onClick={handleSubmit}
              className="btn btn-primary"
            >
              Konfirmasi Jawaban
            </button>
          ) : (
            <button type="button" onClick={handleNext} className="btn btn-primary">
              <span>{current < questions.length - 1 ? 'Soal Berikutnya' : 'Lihat Skor Akhir'}</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizSection;
