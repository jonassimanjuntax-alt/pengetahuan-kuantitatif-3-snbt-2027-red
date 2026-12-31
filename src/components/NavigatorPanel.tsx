import React from 'react';
import { RotateCcw, Send, X } from 'lucide-react';
import type { AppMode, QuestionItem } from '../types/quiz';
import { isAnswerCorrect } from '../utils/irtScoring';

interface NavigatorPanelProps {
  questions: QuestionItem[];
  activeQuestionNumbers: number[];
  answers: Record<number, string>;
  flagged: Record<number, boolean>;
  mode: AppMode;
  tryoutSubmitted: boolean;
  onJumpToQuestion: (qNum: number) => void;
  onRequestReset: () => void;
  onRequestFinish: () => void;
  /** Optional mobile close handler */
  onCloseMobile?: () => void;
}

export const NavigatorPanel: React.FC<NavigatorPanelProps> = ({
  questions,
  activeQuestionNumbers,
  answers,
  flagged,
  mode,
  tryoutSubmitted,
  onJumpToQuestion,
  onRequestReset,
  onRequestFinish,
  onCloseMobile,
}) => {
  const answeredCount = questions.filter((q) => (answers[q.number] ?? '').trim().length > 0).length;
  const flaggedCount = questions.filter((q) => Boolean(flagged[q.number])).length;
  const percent = Math.round((answeredCount / Math.max(1, questions.length)) * 100);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="font-display font-bold text-base text-slate-900">Navigasi Soal</h2>
          <p className="text-xs text-slate-500 font-mono-num">
            {answeredCount}/{questions.length} terjawab ({percent}%)
          </p>
        </div>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Tutup navigasi soal"
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden" aria-label={`Progres pengerjaan ${percent} persen`}>
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Clickable Number Grid 1–20 */}
      <div className="grid grid-cols-5 gap-2" role="navigation" aria-label="Nomor soal 1 sampai 20">
        {questions.map((q) => {
          const isAnswered = (answers[q.number] ?? '').trim().length > 0;
          const isFlag = Boolean(flagged[q.number]);
          const isActive = activeQuestionNumbers.includes(q.number);
          const correct = tryoutSubmitted && isAnswerCorrect(q, answers[q.number]);

          let btnClass =
            'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400 hover:bg-blue-50/60';

          if (mode === 'tryout' && tryoutSubmitted) {
            if (isAnswered) {
              btnClass = correct
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-rose-600 text-white border-rose-600';
            } else {
              btnClass = 'bg-slate-200 text-slate-600 border-slate-300';
            }
          } else if (isFlag) {
            btnClass = 'bg-amber-400 text-slate-950 border-amber-500 font-bold';
          } else if (isAnswered) {
            btnClass = 'bg-blue-600 text-white border-blue-700 font-bold';
          }

          return (
            <button
              key={q.number}
              type="button"
              onClick={() => {
                onJumpToQuestion(q.number);
                onCloseMobile?.();
              }}
              aria-current={isActive ? 'step' : undefined}
              aria-label={`Soal nomor ${q.number}${isAnswered ? ', sudah dijawab' : ', belum dijawab'}${isFlag ? ', ditandai tinjau' : ''}`}
              className={`h-10 rounded-lg border font-mono-num text-sm transition-all cursor-pointer flex items-center justify-center relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${btnClass} ${
                isActive ? 'ring-2 ring-cyan-500 ring-offset-1 scale-[1.03]' : ''
              }`}
            >
              {q.number}
            </button>
          );
        })}
      </div>

      {/* Clear legend */}
      <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-[11.5px] text-slate-600 pt-1 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-blue-600 shrink-0" aria-hidden="true" />
          <span>Sudah dijawab</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-slate-100 border border-slate-300 shrink-0" aria-hidden="true" />
          <span>Belum dijawab</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-amber-400 shrink-0" aria-hidden="true" />
          <span>Ditinjau ({flaggedCount})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded border-2 border-cyan-500 bg-white shrink-0" aria-hidden="true" />
          <span>Sedang dibuka</span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="space-y-2.5 pt-2 border-t border-slate-100">
        <button
          type="button"
          onClick={onRequestFinish}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-display font-bold text-sm bg-gradient-to-r from-[#071636] to-blue-700 hover:from-blue-800 hover:to-cyan-700 text-white shadow-sm transition-all cursor-pointer"
        >
          <Send className="w-4 h-4 text-cyan-300" aria-hidden="true" />
          <span>{mode === 'tryout' && !tryoutSubmitted ? 'SELESAI & LIHAT SKOR IRT' : 'LIHAT EVALUASI IRT'}</span>
        </button>

        <button
          type="button"
          onClick={onRequestReset}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>RESET PROGRES</span>
        </button>
      </div>
    </div>
  );
};
