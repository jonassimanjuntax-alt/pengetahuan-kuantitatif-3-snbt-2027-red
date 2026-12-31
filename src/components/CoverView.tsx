import React from 'react';
import { ArrowRight, BookOpen, Maximize2, Minimize2, Timer } from 'lucide-react';
import { CoverMathIllustration } from './StimulusDiagrams';

interface CoverViewProps {
  hasSavedProgress: boolean;
  answeredCount: number;
  totalQuestions: number;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onStartPractice: () => void;
  onStartTryout: () => void;
  onOpenGuide: () => void;
}

export const CoverView: React.FC<CoverViewProps> = ({
  hasSavedProgress,
  answeredCount,
  totalQuestions,
  isFullscreen,
  onToggleFullscreen,
  onStartPractice,
  onStartTryout,
  onOpenGuide,
}) => {
  return (
    <div className="min-h-screen bg-[#040c1f] text-white relative overflow-hidden flex flex-col">
      {/* Subtle architectural grid & ambient radial light */}
      <div className="absolute inset-0 cover-grid-pattern opacity-70 pointer-events-none" aria-hidden="true" />
      <div
        className="ambient-orb absolute -top-36 -left-24 w-[460px] h-[460px] rounded-full bg-blue-600/25 blur-[110px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="ambient-orb-delay absolute -bottom-32 right-0 w-[440px] h-[440px] rounded-full bg-cyan-500/20 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Minimal Top Bar */}
      <header className="relative z-10 max-w-6xl w-full mx-auto px-6 sm:px-8 py-5 flex items-center justify-between gap-4 border-b border-white/10">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-display font-bold tracking-tight text-sm sm:text-base text-white whitespace-nowrap shrink-0">
            MISTER JONAS
          </span>
          <span className="text-white/30" aria-hidden="true">/</span>
          <span className="text-xs sm:text-sm font-medium text-cyan-300 whitespace-nowrap shrink-0">
            SNBT 2027
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Masuk ke layar penuh'}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-200 bg-white/5 hover:bg-white/12 border border-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">KELUAR FULLSCREEN</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">FULLSCREEN</span>
            </>
          )}
        </button>
      </header>

      {/* Main Split Hero */}
      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-6 sm:px-8 py-10 lg:py-16 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-cyan-300 tracking-wide">
              <span>Persiapan Intensif SNBT 2027</span>
              <span className="text-white/35" aria-hidden="true">·</span>
              <span className="text-blue-200">Identitas Resmi: Mister Jonas</span>
            </div>

            <h1
              className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              PENGETAHUAN KUANTITATIF{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">
                GACOR
              </span>{' '}
              MISTER JONAS 3
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
              Bank latihan dan simulasi try out <strong className="text-white font-semibold">20 soal HOTS</strong> lengkap
              dengan stimulus grafik dan geometri presisi, pembahasan ganda (Formal &amp; Smart Solution),
              narator suara otomatis, serta estimasi skor simulasi <strong className="text-cyan-200 font-semibold">IRT 200–800</strong>.
            </p>

            {/* Primary CTA Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={onStartPractice}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-display font-bold text-sm sm:text-base bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-900/40 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#040c1f]"
              >
                <span>{hasSavedProgress && answeredCount > 0 ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenGuide}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-display font-semibold text-sm sm:text-base bg-white/8 hover:bg-white/14 text-white border border-white/20 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <BookOpen className="w-4 h-4 text-cyan-300" aria-hidden="true" />
                <span>PETUNJUK PENGGUNAAN</span>
              </button>
            </div>

            {/* Quiet secondary Try Out link + saved progress text */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs sm:text-sm text-slate-300">
              <button
                type="button"
                onClick={onStartTryout}
                className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-cyan-200 underline underline-offset-4 decoration-cyan-400/50 transition-colors font-semibold cursor-pointer whitespace-nowrap"
              >
                <Timer className="w-4 h-4" aria-hidden="true" />
                <span>Masuk Mode Try Out (30 Menit)</span>
              </button>

              {hasSavedProgress && answeredCount > 0 && (
                <>
                  <span className="text-white/25" aria-hidden="true">·</span>
                  <span className="font-mono-num text-slate-300">
                    Progres tersimpan: {answeredCount}/{totalQuestions} soal
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px]">
              <CoverMathIllustration />
            </div>
          </div>
        </div>
      </main>

      {/* Clean unboxed key highlights strip */}
      <footer className="relative z-10 max-w-6xl w-full mx-auto px-6 sm:px-8 py-5 border-t border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-num">
            <span>20 Soal HOTS</span>
            <span className="text-white/25" aria-hidden="true">·</span>
            <span>16 Slide Terstruktur</span>
            <span className="text-white/25" aria-hidden="true">·</span>
            <span>Skala Simulasi IRT 200–800</span>
          </div>
          <p className="text-cyan-200/80 italic">
            "Logika tajam, hitung tenang, SNBT 2027 siap ditaklukkan."
          </p>
        </div>
      </footer>
    </div>
  );
};
