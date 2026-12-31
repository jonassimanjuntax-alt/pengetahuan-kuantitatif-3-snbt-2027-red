import React, { useEffect, useState } from 'react';
import { X, BookOpenCheck, Zap, AlertTriangle, CheckCircle2, HelpCircle } from 'lucide-react';
import type { QuestionItem } from '../types/quiz';
import type { UseTTSReturn } from '../hooks/useTTS';
import { MathText } from './MathText';
import { TTSActionButton, TTSControlCluster } from './TTSBar';

/* ===================== GUIDE MODAL ===================== */
interface GuideModalProps {
  open: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#071636] text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="w-5 h-5 text-cyan-300" aria-hidden="true" />
            <h2 id="guide-modal-title" className="font-display font-bold text-lg">
              Petunjuk Penggunaan
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup petunjuk"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto custom-scroll space-y-5 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h3 className="font-display font-bold text-base text-slate-900">1. Struktur 20 Soal &amp; 16 Slide</h3>
            <p>
              Aplikasi memuat seluruh <strong className="text-slate-900">20 soal HOTS Pengetahuan Kuantitatif</strong> dengan
              bentuk dan urutan yang mengikuti struktur sumber aslinya: Pilihan Ganda (1–11), Pilihan Ganda Kompleks
              (12–14), Perbandingan P dan Q (15–17), Isian Singkat (18), dan Kecukupan Data (19–20).
              Soal dengan stimulus bersama (<strong>6–8</strong> dan <strong>9–11</strong>) ditampilkan satu kali bersama
              stimulusnya dalam satu slide.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-bold text-base text-slate-900">2. Dua Mode Belajar</h3>
            <ul className="space-y-1.5 list-disc pl-5">
              <li>
                <strong className="text-blue-700">Mode Latihan:</strong> Kamu dapat menjawab soal, mendengarkan narator
                suara, dan menekan tombol <strong>BUKA PEMBAHASAN</strong> untuk mempelajari <em>Pembahasan Formal</em> dan{' '}
                <em>Pembahasan Kilat / Smart Solution</em>.
              </li>
              <li>
                <strong className="text-cyan-700">Mode Try Out:</strong> Simulasi ujian 30 menit. Kunci jawaban dan
                pembahasan disembunyikan selama ujian berlangsung. Setelah selesai, laporan estimasi skor{' '}
                <strong>simulasi IRT 200–800</strong> langsung ditampilkan.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-bold text-base text-slate-900">3. Narator Suara Multibahasa (TTS)</h3>
            <p>
              Gunakan tombol <strong>DENGARKAN SOAL</strong>, <strong>DENGARKAN STIMULUS</strong>, atau{' '}
              <strong>DENGARKAN PEMBAHASAN</strong>. Bahasa otomatis menyesuaikan teks (Indonesia/Inggris), dan rumus
              matematika dibacakan secara natural tanpa kode LaTeX mentah.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display font-bold text-base text-slate-900">4. Progres Otomatis &amp; Reset</h3>
            <p>
              Seluruh jawaban, penanda tinjau (ragu-ragu), mode aktif, dan sisa waktu try out tersimpan otomatis di{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-100 font-mono-num text-xs">localStorage</code> browser.
              Gunakan tombol <strong>RESET PROGRES</strong> jika ingin mengulang seluruh soal dari awal.
            </p>
          </section>

          <section className="p-4 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-900 text-xs sm:text-sm">
            <strong>Catatan Transparansi Skor IRT:</strong> Skor 200–800 pada aplikasi ini dihitung menggunakan model
            psikometrik <strong>3PL Item Response Theory (EAP)</strong> dengan parameter soal <em>simulasi</em> untuk
            keperluan latihan internal, bukan hasil kalibrasi nasional atau skor resmi SNBT.
          </section>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-sm font-display font-bold bg-[#071636] text-white hover:bg-blue-900 transition-colors cursor-pointer"
          >
            Saya Mengerti
          </button>
        </div>
      </div>
    </div>
  );
};

/* ===================== CONFIRM DIALOG ===================== */
interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  confirmVariant?: 'danger' | 'primary';
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title,
  description,
  confirmLabel,
  confirmVariant = 'primary',
  onConfirm,
  onCancel,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          <div
            className={`p-2 rounded-xl shrink-0 ${
              confirmVariant === 'danger' ? 'bg-rose-100 text-rose-700' : 'bg-blue-100 text-blue-700'
            }`}
          >
            <AlertTriangle className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 id="confirm-dialog-title" className="font-display font-bold text-lg text-slate-900">
              {title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-4 py-2 rounded-xl text-sm font-semibold text-white transition-colors cursor-pointer ${
              confirmVariant === 'danger'
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ===================== SOLUTION MODAL ===================== */
interface SolutionModalProps {
  question: QuestionItem | null;
  userAnswer?: string;
  tts: UseTTSReturn;
  onClose: () => void;
}

export const SolutionModal: React.FC<SolutionModalProps> = ({
  question,
  userAnswer,
  tts,
  onClose,
}) => {
  const [tab, setTab] = useState<'formal' | 'kilat'>('formal');

  useEffect(() => {
    setTab('formal');
  }, [question?.id]);

  useEffect(() => {
    if (!question) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        tts.stop();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [question, onClose, tts]);

  if (!question) return null;

  const isCorrect =
    userAnswer &&
    userAnswer.trim().toUpperCase() === question.correctAnswer.trim().toUpperCase();
  const hasAnswer = Boolean(userAnswer && userAnswer.trim().length > 0);

  const handleClose = () => {
    tts.stop();
    onClose();
  };

  const activeSpeechId = tab === 'formal' ? `sol-formal-${question.number}` : `sol-kilat-${question.number}`;
  const activeSpeechText =
    tab === 'formal' ? question.solution.formalSpeech : question.solution.kilatSpeech;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="solution-modal-title"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-2xl border border-cyan-200/70 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-gradient-to-r from-[#071636] via-[#0d275a] to-[#0a3663] text-white flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-cyan-200 font-medium">
              <span>Pembahasan Super Lengkap</span>
              <span aria-hidden="true">·</span>
              <span>{question.domain}</span>
            </div>
            <h2 id="solution-modal-title" className="font-display font-bold text-lg sm:text-xl truncate">
              Soal Nomor {question.number} — Kunci: {question.correctAnswer}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup pembahasan"
            className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Result strip + Tabs + TTS */}
        <div className="px-5 sm:px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
            <button
              type="button"
              onClick={() => {
                tts.stop();
                setTab('formal');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                tab === 'formal'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpenCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Pembahasan Formal</span>
            </button>
            <button
              type="button"
              onClick={() => {
                tts.stop();
                setTab('kilat');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                tab === 'kilat'
                  ? 'bg-white text-cyan-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Smart Solution</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {tts.supported && (
              <>
                <TTSActionButton
                  label="DENGARKAN PEMBAHASAN"
                  active={tts.activeId === activeSpeechId && tts.status !== 'idle'}
                  onClick={() => tts.speak(activeSpeechId, activeSpeechText)}
                />
                <TTSControlCluster
                  supported={tts.supported}
                  status={tts.activeId === activeSpeechId ? tts.status : 'idle'}
                  onPause={tts.pause}
                  onResume={tts.resume}
                  onStop={tts.stop}
                />
              </>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto custom-scroll space-y-5 text-[15px] leading-relaxed text-slate-800">
          {/* Status banner relative to learner's answer */}
          {hasAnswer ? (
            <div
              className={`px-4 py-3 rounded-xl border text-sm font-medium flex items-center gap-2.5 ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isCorrect
                  ? `Jawaban kamu (${userAnswer}) BENAR! Pertahankan penalaran tajammu.`
                  : `Jawaban kamu (${userAnswer}) belum tepat. Kunci jawaban yang benar adalah ${question.correctAnswer}.`}
              </span>
            </div>
          ) : (
            <div className="px-4 py-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-sm">
              Kamu belum mengunci jawaban untuk soal ini. Simak alur berpikirnya di bawah ini.
            </div>
          )}

          {tab === 'formal' ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <p className="text-xs font-semibold text-blue-700">Diketahui</p>
                  <div className="text-sm text-slate-800 leading-[1.85]">
                    <MathText text={question.solution.formal.diketahui} />
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <p className="text-xs font-semibold text-blue-700">Ditanyakan</p>
                  <div className="text-sm text-slate-800 leading-[1.85]">
                    <MathText text={question.solution.formal.ditanyakan} />
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-100 space-y-1">
                <p className="text-xs font-semibold text-blue-800">Konsep &amp; Rumus Utama</p>
                <div className="text-sm text-slate-800">
                  <MathText text={question.solution.formal.konsep} />
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-display font-bold text-base text-slate-900">
                  Langkah Penyelesaian Sistematis
                </h3>
                <ol className="space-y-2.5">
                  {question.solution.formal.langkah.map((step, i) => (
                    <li
                      key={`step-${i}`}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/90"
                    >
                      <span className="font-mono-num text-xs font-bold w-6 h-6 rounded-md bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <div className="min-w-0 flex-1 text-sm sm:text-[15px]">
                        <MathText text={step} />
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-1">
                <p className="text-xs font-semibold text-emerald-800">Kesimpulan Akhir</p>
                <div className="text-sm sm:text-base font-medium text-emerald-950">
                  <MathText text={question.solution.formal.kesimpulan} />
                </div>
              </div>

              {question.solution.formal.analisisOpsi && question.solution.formal.analisisOpsi.length > 0 && (
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-sm text-slate-900">
                    Analisis Opsi Pengecoh (Mengapa Opsi Lain Salah)
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-700 bg-slate-50 rounded-xl p-4 border border-slate-200/80">
                    {question.solution.formal.analisisOpsi.map((item, i) => (
                      <li key={`opt-${i}`} className="flex items-start gap-2">
                        <span className="text-rose-500 font-bold" aria-hidden="true">×</span>
                        <MathText text={item} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-cyan-50/75 border border-cyan-200 space-y-1">
                <p className="text-xs font-semibold text-cyan-800">Trik &amp; Pola Tercepat</p>
                <div className="text-sm sm:text-base font-medium text-slate-900">
                  <MathText text={question.solution.kilat.strategiUtama} />
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-display font-bold text-base text-slate-900">
                  Eksekusi Cepat Ala Peserta Skor 700+
                </h3>
                <ol className="space-y-2.5">
                  {question.solution.kilat.langkahCepat.map((step, i) => (
                    <li
                      key={`fast-${i}`}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-cyan-200/80"
                    >
                      <span className="font-mono-num text-xs font-bold w-6 h-6 rounded-md bg-cyan-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <div className="min-w-0 flex-1 text-sm sm:text-[15px]">
                        <MathText text={step} />
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="p-4 rounded-xl bg-amber-50/90 border border-amber-200 space-y-1">
                <p className="text-xs font-semibold text-amber-800">Jebakan yang Wajib Dihindari</p>
                <div className="text-sm text-amber-950">
                  <MathText text={question.solution.kilat.jebakan} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
          <span className="text-xs font-mono-num text-slate-500">
            Parameter IRT simulasi: a={question.irt.a.toFixed(2)}, b={question.irt.b.toFixed(2)}, c={question.irt.c.toFixed(2)}
          </span>
          <button
            type="button"
            onClick={handleClose}
            className="px-5 py-2 rounded-xl text-sm font-display font-bold bg-[#071636] text-white hover:bg-blue-900 transition-colors cursor-pointer"
          >
            Tutup Pembahasan
          </button>
        </div>
      </div>
    </div>
  );
};
