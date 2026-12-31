import React from 'react';
import { BookOpenCheck, Flag, CheckCircle2, XCircle } from 'lucide-react';
import type { AppMode, QuestionItem } from '../types/quiz';
import type { UseTTSReturn } from '../hooks/useTTS';
import { isAnswerCorrect } from '../utils/irtScoring';
import { MathText } from './MathText';
import { TTSActionButton, TTSControlCluster } from './TTSBar';

interface QuestionCardProps {
  question: QuestionItem;
  mode: AppMode;
  tryoutSubmitted: boolean;
  userAnswer: string;
  isFlagged: boolean;
  tts: UseTTSReturn;
  onSelectAnswer: (questionNumber: number, value: string) => void;
  onToggleFlag: (questionNumber: number) => void;
  onOpenSolution: (question: QuestionItem) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  mode,
  tryoutSubmitted,
  userAnswer,
  isFlagged,
  tts,
  onSelectAnswer,
  onToggleFlag,
  onOpenSolution,
}) => {
  const canShowSolution = mode === 'practice' || tryoutSubmitted;
  const hasAnswer = userAnswer.trim().length > 0;
  const isCorrect = isAnswerCorrect(question, userAnswer);
  const showInstantFeedback = mode === 'tryout' && tryoutSubmitted;

  const speechId = `soal-${question.number}`;
  const fullSpeech = [
    question.speechText,
    ...(question.statements ? question.statements.map((s) => s.speech) : []),
    ...(question.pqTable ? [question.pqTable.pSpeech, question.pqTable.qSpeech] : []),
    ...(question.options ? question.options.map((o) => o.speechText) : []),
  ].join('. ');

  return (
    <article
      className="energy-card-shell w-full"
      aria-label={`Soal nomor ${question.number}`}
    >
      <div className="energy-card-inner p-5 sm:p-7 space-y-5">
        {/* Top Row: Number, metadata (clean unboxed text), Review flag */}
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-mono-num text-sm font-bold px-2.5 py-1 rounded-lg bg-[#071636] text-white">
              No. {question.number}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-blue-700">
              {question.typeLabel}
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-xs sm:text-sm text-slate-600">{question.domain}</span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-xs font-medium text-slate-500">{question.difficultyLabel}</span>
          </div>

          <button
            type="button"
            onClick={() => onToggleFlag(question.number)}
            aria-pressed={isFlagged}
            aria-label={isFlagged ? `Hapus tanda tinjau soal ${question.number}` : `Tandai soal ${question.number} untuk ditinjau`}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
              isFlagged
                ? 'bg-amber-100 text-amber-900 border border-amber-300'
                : 'bg-slate-100 text-slate-600 hover:bg-amber-50 hover:text-amber-800 border border-slate-200/80'
            }`}
          >
            <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-500 text-amber-600' : ''}`} aria-hidden="true" />
            <span>{isFlagged ? 'Ditinjau' : 'Tandai Tinjau'}</span>
          </button>
        </div>

        {/* Question Prompt */}
        <div className="text-[15.5px] sm:text-[17px] leading-[1.72] text-slate-900 font-medium">
          <MathText text={question.prompt} />
        </div>

        {/* Statements for PGK (1)-(4) or Data Sufficiency (1)-(2) */}
        {question.statements && question.statements.length > 0 && (
          <div className="rounded-xl bg-slate-50/90 border border-slate-200/90 p-4 space-y-2.5">
            {question.statements.map((st) => (
              <div key={st.index} className="flex items-start gap-3 text-[15px] sm:text-[16px] text-slate-800">
                <span className="font-mono-num font-bold text-blue-700 shrink-0 min-w-[28px]">
                  {st.index}
                </span>
                <div className="min-w-0 flex-1">
                  <MathText text={st.content} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Comparison Table for P vs Q questions */}
        {question.pqTable && (
          <div className="overflow-x-auto rounded-xl border border-slate-300/80">
            <table className="w-full text-center border-collapse">
              <thead>
                <tr className="bg-[#071636] text-white font-display font-bold text-sm sm:text-base">
                  <th className="w-1/2 py-2.5 px-4 border-r border-white/15">
                    {question.pqTable.pLabel || 'P'}
                  </th>
                  <th className="w-1/2 py-2.5 px-4">
                    {question.pqTable.qLabel || 'Q'}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-gradient-to-b from-blue-50/50 to-white">
                  <td className="py-5 px-4 border-r border-slate-200 text-lg sm:text-xl font-medium">
                    <MathText text={`$${question.pqTable.pLatex}$`} />
                  </td>
                  <td className="py-5 px-4 text-lg sm:text-xl font-medium">
                    <MathText text={`$${question.pqTable.qLatex}$`} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Answer Area: Options OR Short Answer Input */}
        {question.type === 'short_answer' ? (
          <div className="space-y-2.5 pt-1">
            <label
              htmlFor={`short-answer-${question.number}`}
              className="block text-sm font-semibold text-slate-800"
            >
              Jawaban Isian Singkat (Bilangan Cacah)
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                id={`short-answer-${question.number}`}
                type="text"
                inputMode="numeric"
                disabled={tryoutSubmitted}
                value={userAnswer}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/[^0-9]/g, '');
                  onSelectAnswer(question.number, cleaned);
                }}
                placeholder="Ketik angka jawaban..."
                className="w-full sm:w-64 px-4 py-3 rounded-xl font-mono-num text-lg font-bold text-slate-900 bg-slate-50 border-2 border-slate-300 focus:border-blue-600 focus:bg-white focus:outline-none transition-colors disabled:opacity-70"
              />
              {showInstantFeedback && (
                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-bold ${
                    isCorrect ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>Benar ({question.correctAnswer})</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Kunci: {question.correctAnswer}</span>
                    </>
                  )}
                </span>
              )}
            </div>
            {question.shortAnswerHint && (
              <p className="text-xs text-slate-500">{question.shortAnswerHint}</p>
            )}
          </div>
        ) : (
          <div className="space-y-2.5 pt-1" role="radiogroup" aria-label={`Pilihan jawaban soal ${question.number}`}>
            {question.options?.map((opt) => {
              const selected = userAnswer === opt.id;
              const isOptionKey = opt.id === question.correctAnswer;

              let optionStyle =
                'border-slate-200 bg-slate-50/70 hover:bg-blue-50/70 hover:border-blue-300 text-slate-800';
              let badgeStyle = 'bg-white border-slate-300 text-slate-700';

              if (showInstantFeedback) {
                if (isOptionKey) {
                  optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                  badgeStyle = 'bg-emerald-600 border-emerald-600 text-white';
                } else if (selected && !isOptionKey) {
                  optionStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                  badgeStyle = 'bg-rose-600 border-rose-600 text-white';
                }
              } else if (selected) {
                optionStyle =
                  'border-blue-600 bg-gradient-to-r from-blue-50 to-cyan-50 text-slate-950 shadow-sm';
                badgeStyle = 'bg-blue-600 border-blue-600 text-white';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={opt.speechText}
                  disabled={tryoutSubmitted}
                  onClick={() => onSelectAnswer(question.number, opt.id)}
                  className={`w-full text-left flex items-center gap-3.5 px-4 py-3 rounded-xl border-2 transition-all cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${optionStyle}`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg border font-display font-bold text-sm flex items-center justify-center shrink-0 transition-colors ${badgeStyle}`}
                  >
                    {opt.id}
                  </span>
                  <span className="min-w-0 flex-1 text-[15px] sm:text-[16px] leading-snug">
                    <MathText text={opt.label} />
                  </span>
                  {showInstantFeedback && isOptionKey && (
                    <span className="text-xs font-bold text-emerald-700 shrink-0">Kunci</span>
                  )}
                  {showInstantFeedback && selected && !isOptionKey && (
                    <span className="text-xs font-bold text-rose-700 shrink-0">Pilihanmu</span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Bottom Action Bar: TTS & BUKA PEMBAHASAN */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {tts.supported && (
              <>
                <TTSActionButton
                  label="DENGARKAN SOAL"
                  active={tts.activeId === speechId && tts.status !== 'idle'}
                  onClick={() => tts.speak(speechId, fullSpeech)}
                  ariaLabel={`Dengarkan soal nomor ${question.number}`}
                />
                <TTSControlCluster
                  supported={tts.supported}
                  status={tts.activeId === speechId ? tts.status : 'idle'}
                  onPause={tts.pause}
                  onResume={tts.resume}
                  onStop={tts.stop}
                />
              </>
            )}
          </div>

          {canShowSolution && (
            <button
              type="button"
              onClick={() => onOpenSolution(question)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-display font-bold text-xs sm:text-sm bg-gradient-to-r from-[#071636] to-blue-700 hover:from-blue-800 hover:to-cyan-700 text-white shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <BookOpenCheck className="w-4 h-4 text-cyan-300" aria-hidden="true" />
              <span>BUKA PEMBAHASAN</span>
            </button>
          )}
        </div>

        {/* Practice mode gentle answer confirmation note (without leaking key prematurely!) */}
        {mode === 'practice' && hasAnswer && (
          <p className="text-xs text-slate-500 font-medium">
            Jawabanmu tersimpan otomatis ({userAnswer}). Tekan <strong>BUKA PEMBAHASAN</strong> untuk mengecek kunci &amp; strategi tercepat.
          </p>
        )}
      </div>
    </article>
  );
};
