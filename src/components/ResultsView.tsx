import React from 'react';
import { Award, RotateCcw, ArrowLeft, BookOpenCheck, CheckCircle2, XCircle, MinusCircle } from 'lucide-react';
import type { IRTResult, QuestionItem } from '../types/quiz';

interface ResultsViewProps {
  result: IRTResult;
  questions: QuestionItem[];
  onBackToReview: () => void;
  onOpenSolution: (question: QuestionItem) => void;
  onRequestReset: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({
  result,
  questions,
  onBackToReview,
  onOpenSolution,
  onRequestReset,
}) => {
  // Normalized angle for SVG gauge (200..800 -> 0..1)
  const ratio = Math.max(0, Math.min(1, (result.score - 200) / 600));
  const radius = 84;
  const circumference = Math.PI * radius; // semicircle
  const dashOffset = circumference * (1 - ratio);

  return (
    <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 space-y-7">
      {/* Header banner */}
      <div className="energy-card-shell">
        <div className="energy-card-inner-dark p-6 sm:p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Gauge Column */}
            <div className="md:col-span-5 flex flex-col items-center">
              <svg viewBox="0 0 220 132" className="w-full max-w-[240px]" role="img" aria-label={`Skor estimasi simulasi IRT ${result.score} dari rentang 200 sampai 800`}>
                <defs>
                  <linearGradient id="irtGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="55%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
                <path
                  d="M 26 112 A 84 84 0 0 1 194 112"
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  d="M 26 112 A 84 84 0 0 1 194 112"
                  fill="none"
                  stroke="url(#irtGrad)"
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                />
                <text
                  x="110"
                  y="90"
                  textAnchor="middle"
                  fontSize="44"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                  fill="#ffffff"
                >
                  {result.score}
                </text>
                <text
                  x="110"
                  y="114"
                  textAnchor="middle"
                  fontSize="11"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fill="#bae6fd"
                >
                  Estimasi Skor Simulasi IRT (200–800)
                </text>
                <text x="24" y="128" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#94a3b8">
                  200
                </text>
                <text x="196" y="128" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#94a3b8">
                  800
                </text>
              </svg>
              <div className="mt-2 text-xs font-mono-num text-cyan-200/90">
                θ (theta) = {result.theta >= 0 ? `+${result.theta.toFixed(2)}` : result.theta.toFixed(2)} · SE ≈ {result.standardError.toFixed(2)}
              </div>
            </div>

            {/* Summary Column */}
            <div className="md:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>Hasil Evaluasi Try Out · SNBT 2027</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl leading-tight text-white">
                {result.abilityLevel}
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-white/8 border border-white/12">
                  <div className="text-xs text-emerald-300 font-medium">Benar</div>
                  <div className="font-mono-num text-2xl font-bold text-white">{result.correctCount}</div>
                </div>
                <div className="p-3 rounded-xl bg-white/8 border border-white/12">
                  <div className="text-xs text-rose-300 font-medium">Salah</div>
                  <div className="font-mono-num text-2xl font-bold text-white">{result.wrongCount}</div>
                </div>
                <div className="p-3 rounded-xl bg-white/8 border border-white/12">
                  <div className="text-xs text-slate-300 font-medium">Kosong</div>
                  <div className="font-mono-num text-2xl font-bold text-white">{result.unansweredCount}</div>
                </div>
                <div className="p-3 rounded-xl bg-white/8 border border-white/12">
                  <div className="text-xs text-cyan-300 font-medium">Ketepatan</div>
                  <div className="font-mono-num text-2xl font-bold text-white">{result.accuracyPercent}%</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={onBackToReview}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-display font-bold text-sm bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Tinjau Soal &amp; Pembahasan</span>
                </button>
                <button
                  type="button"
                  onClick={onRequestReset}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-display font-semibold text-sm bg-white/10 hover:bg-white/18 text-white border border-white/20 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Ulangi dari Awal</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Transparent Psychometric Disclaimer */}
      <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs sm:text-sm leading-relaxed">
        <strong>Catatan Metodologi IRT:</strong> Skor akhir berada pada rentang <strong>200–800</strong> dan dihitung
        menggunakan pendekatan psikometrik <strong>3PL Item Response Theory (Expected A Posteriori / EAP)</strong> yang
        memperhitungkan daya pembeda (<em>a</em>), tingkat kesulitan (<em>b</em>), dan faktor tebakan (<em>c</em>).
        Karena aplikasi ini belum menggunakan data kalibrasi respons peserta berskala nasional, parameter butir yang
        dipakai bersifat <strong>simulasi edukatif</strong>. Skor ini bukan skor resmi SNBT maupun hasil kalibrasi nasional.
      </div>

      {/* Domain Mastery Breakdown + Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h3 className="font-display font-bold text-lg text-slate-900">
            Analisis Kemampuan per Domain
          </h3>
          <div className="space-y-4">
            {result.domainStats.map((stat) => (
              <div key={stat.domain} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-semibold text-slate-800">{stat.domain}</span>
                  <span className="font-mono-num text-xs text-slate-600">
                    {stat.correct}/{stat.total} benar · <strong>{stat.accuracy}%</strong>
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      stat.accuracy >= 80
                        ? 'bg-emerald-500'
                        : stat.accuracy >= 50
                        ? 'bg-blue-600'
                        : 'bg-rose-500'
                    }`}
                    style={{ width: `${stat.accuracy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h3 className="font-display font-bold text-lg text-slate-900">
            Rekomendasi Peningkatan
          </h3>
          <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
            {result.recommendations.map((rec, i) => (
              <li key={`rec-${i}`} className="flex items-start gap-2.5">
                <span className="font-mono-num text-xs font-bold w-5 h-5 rounded-md bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Item-by-Item Diagnostic Table */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-display font-bold text-lg text-slate-900">
            Rincian Jawaban &amp; Parameter IRT per Soal
          </h3>
          <span className="text-xs font-mono-num text-slate-500">20 Butir Soal</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 text-xs font-semibold border-b border-slate-200">
                <th className="py-3 px-4">No.</th>
                <th className="py-3 px-4">Domain</th>
                <th className="py-3 px-4">Jawabanmu</th>
                <th className="py-3 px-4">Kunci</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">IRT (a / b / c)</th>
                <th className="py-3 px-4 text-right">Pembahasan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {result.questionResults.map((item) => {
                const qObj = questions.find((q) => q.number === item.number);
                return (
                  <tr key={item.number} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono-num font-bold text-slate-900">{item.number}</td>
                    <td className="py-3 px-4 text-slate-700">{item.domain}</td>
                    <td className="py-3 px-4 font-mono-num font-semibold text-slate-900">
                      {item.isAnswered ? item.userAnswer : '—'}
                    </td>
                    <td className="py-3 px-4 font-mono-num font-bold text-blue-700">{item.correctAnswer}</td>
                    <td className="py-3 px-4">
                      {item.isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Benar</span>
                        </span>
                      ) : item.isAnswered ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700">
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Salah</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                          <MinusCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Kosong</span>
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-mono-num text-xs text-slate-500">
                      {item.irt.a.toFixed(2)} / {item.irt.b.toFixed(2)} / {item.irt.c.toFixed(2)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {qObj && (
                        <button
                          type="button"
                          onClick={() => onOpenSolution(qObj)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-blue-700 hover:bg-blue-50 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <BookOpenCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Buka</span>
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
