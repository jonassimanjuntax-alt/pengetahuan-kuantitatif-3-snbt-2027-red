import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Home,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Timer,
  BookOpen,
} from 'lucide-react';
import { STIMULUS_GROUPS } from './data/groups';
import { QUESTIONS } from './data/questions';
import type { AppMode, PersistedProgress, QuestionItem } from './types/quiz';
import { evaluateIRT } from './utils/irtScoring';
import {
  DEFAULT_TRYOUT_SECONDS,
  clearProgress,
  createInitialProgress,
  loadProgress,
  saveProgress,
} from './utils/storage';
import { useTTS } from './hooks/useTTS';
import { CoverView } from './components/CoverView';
import { QuestionCard } from './components/QuestionCard';
import { Q4GridDiagram, Q9TriangleDiagram } from './components/StimulusDiagrams';
import { MathText } from './components/MathText';
import { TTSActionButton, TTSControlCluster } from './components/TTSBar';
import { NavigatorPanel } from './components/NavigatorPanel';
import { ConfirmDialog, GuideModal, SolutionModal } from './components/Modals';
import { ResultsView } from './components/ResultsView';

type Screen = 'cover' | 'workspace' | 'results';

function formatTimer(totalSec: number): string {
  const safe = Math.max(0, totalSec);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function App() {
  const [progress, setProgress] = useState<PersistedProgress>(() => loadProgress());
  const [screen, setScreen] = useState<Screen>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'workspace';
    }
    return 'cover';
  });

  const [guideOpen, setGuideOpen] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [finishConfirmOpen, setFinishConfirmOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeSolution, setActiveSolution] = useState<QuestionItem | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const tts = useTTS();

  // Persist progress automatically to localStorage
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Track browser fullscreen state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Countdown timer when in active Try Out mode
  useEffect(() => {
    if (
      screen !== 'workspace' ||
      progress.mode !== 'tryout' ||
      progress.tryoutSubmitted ||
      !progress.tryoutStarted
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev.tryoutRemainingSec <= 1) {
          return { ...prev, tryoutRemainingSec: 0, tryoutSubmitted: true };
        }
        return { ...prev, tryoutRemainingSec: prev.tryoutRemainingSec - 1 };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [screen, progress.mode, progress.tryoutSubmitted, progress.tryoutStarted]);

  // Automatically open results view when timer hits 0
  useEffect(() => {
    if (progress.mode === 'tryout' && progress.tryoutSubmitted && progress.tryoutRemainingSec === 0 && screen === 'workspace') {
      setScreen('results');
    }
  }, [progress.mode, progress.tryoutSubmitted, progress.tryoutRemainingSec, screen]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted iframe contexts safely
    }
  }, []);

  const currentSlideIndex = Math.max(0, Math.min(STIMULUS_GROUPS.length - 1, progress.activeSlideIndex));
  const currentGroup = STIMULUS_GROUPS[currentSlideIndex];

  const slideQuestions = useMemo(
    () =>
      currentGroup.questionNumbers
        .map((num) => QUESTIONS.find((q) => q.number === num))
        .filter((q): q is QuestionItem => Boolean(q)),
    [currentGroup]
  );

  const answeredCount = useMemo(
    () => QUESTIONS.filter((q) => (progress.answers[q.number] ?? '').trim().length > 0).length,
    [progress.answers]
  );

  const irtResult = useMemo(
    () => evaluateIRT(QUESTIONS, progress.answers),
    [progress.answers]
  );

  const handleStartPractice = () => {
    tts.stop();
    setProgress((prev) => ({ ...prev, mode: 'practice' }));
    setScreen('workspace');
  };

  const handleStartTryout = () => {
    tts.stop();
    setProgress((prev) => ({
      ...prev,
      mode: 'tryout',
      tryoutStarted: true,
      tryoutRemainingSec: prev.tryoutRemainingSec > 0 ? prev.tryoutRemainingSec : DEFAULT_TRYOUT_SECONDS,
    }));
    setScreen('workspace');
  };

  const handleSwitchMode = (nextMode: AppMode) => {
    if (nextMode === progress.mode) return;
    tts.stop();
    setActiveSolution(null);
    setProgress((prev) => ({
      ...prev,
      mode: nextMode,
      tryoutStarted: nextMode === 'tryout' ? true : prev.tryoutStarted,
    }));
    setScreen('workspace');
  };

  const handleSelectAnswer = useCallback((questionNumber: number, value: string) => {
    setProgress((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionNumber]: value },
    }));
  }, []);

  const handleToggleFlag = useCallback((questionNumber: number) => {
    setProgress((prev) => ({
      ...prev,
      flagged: { ...prev.flagged, [questionNumber]: !prev.flagged[questionNumber] },
    }));
  }, []);

  const handleGoSlide = useCallback(
    (nextIndex: number) => {
      tts.stop();
      const clamped = Math.max(0, Math.min(STIMULUS_GROUPS.length - 1, nextIndex));
      setProgress((prev) => ({ ...prev, activeSlideIndex: clamped }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [tts]
  );

  const handleJumpToQuestion = useCallback(
    (qNum: number) => {
      const targetIdx = STIMULUS_GROUPS.findIndex((g) => g.questionNumbers.includes(qNum));
      if (targetIdx !== -1) {
        handleGoSlide(targetIdx);
      }
    },
    [handleGoSlide]
  );

  const handleRequestFinish = () => {
    tts.stop();
    if (progress.mode === 'tryout' && !progress.tryoutSubmitted) {
      setFinishConfirmOpen(true);
    } else {
      setScreen('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleConfirmFinishTryout = () => {
    setFinishConfirmOpen(false);
    setProgress((prev) => ({ ...prev, tryoutSubmitted: true }));
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmReset = () => {
    tts.stop();
    clearProgress();
    setActiveSolution(null);
    setResetConfirmOpen(false);
    setProgress(createInitialProgress());
    setScreen('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ===================== COVER SCREEN =====================
  if (screen === 'cover') {
    return (
      <>
        <CoverView
          hasSavedProgress={answeredCount > 0 || progress.activeSlideIndex > 0}
          answeredCount={answeredCount}
          totalQuestions={QUESTIONS.length}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onStartPractice={handleStartPractice}
          onStartTryout={handleStartTryout}
          onOpenGuide={() => setGuideOpen(true)}
        />
        <GuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
      </>
    );
  }

  // ===================== WORKSPACE & RESULTS SHARED SHELL =====================
  const timerUrgent =
    progress.mode === 'tryout' && !progress.tryoutSubmitted && progress.tryoutRemainingSec <= 300;
  const stimulusSpeechId = `stim-${currentGroup.groupId}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#f3f7fd] text-[#0b1630]">
      {/* Persistent Top Header */}
      <header className="sticky top-0 z-30 bg-[#051029] text-white border-b border-cyan-400/25 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          {/* Brand zone */}
          <button
            type="button"
            onClick={() => {
              tts.stop();
              setScreen('cover');
            }}
            className="flex items-center gap-2.5 text-left min-w-0 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg px-1"
            aria-label="Kembali ke halaman cover"
          >
            <Home className="w-4 h-4 text-cyan-300 shrink-0 group-hover:scale-110 transition-transform" aria-hidden="true" />
            <div className="min-w-0">
              <div className="font-display font-bold text-xs sm:text-sm tracking-tight text-white truncate">
                PENGETAHUAN KUANTITATIF GACOR MISTER JONAS 3
              </div>
              <div className="text-[11px] text-cyan-200/90 font-medium flex items-center gap-1.5">
                <span>MISTER JONAS</span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span>SNBT 2027</span>
              </div>
            </div>
          </button>

          {/* Header actions */}
          <div className="flex items-center gap-2 shrink-0">
            {progress.mode === 'tryout' && !progress.tryoutSubmitted && (
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono-num text-xs sm:text-sm font-bold border ${
                  timerUrgent
                    ? 'bg-rose-500/20 border-rose-400/60 text-rose-200'
                    : 'bg-cyan-500/15 border-cyan-400/40 text-cyan-200'
                }`}
                aria-label={`Sisa waktu try out ${formatTimer(progress.tryoutRemainingSec)}`}
              >
                <Timer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{formatTimer(progress.tryoutRemainingSec)}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              aria-label="Buka petunjuk penggunaan"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-200 bg-white/8 hover:bg-white/15 border border-white/15 transition-colors cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Petunjuk</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-200 bg-white/8 hover:bg-white/15 border border-white/15 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden md:inline">{isFullscreen ? 'Normal' : 'Fullscreen'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      {screen === 'results' ? (
        <main className="flex-1">
          <ResultsView
            result={irtResult}
            questions={QUESTIONS}
            onBackToReview={() => {
              setScreen('workspace');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenSolution={(q) => setActiveSolution(q)}
            onRequestReset={() => setResetConfirmOpen(true)}
          />
        </main>
      ) : (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-7">
          {/* Workspace Sub-toolbar: Mode Toggle + Slide Info + Mobile Navigator Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/80 border border-slate-300/60">
              <button
                type="button"
                onClick={() => handleSwitchMode('practice')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  progress.mode === 'practice'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Mode Latihan</span>
              </button>
              <button
                type="button"
                onClick={() => handleSwitchMode('tryout')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  progress.mode === 'tryout'
                    ? 'bg-[#071636] text-cyan-200 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Timer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Mode Try Out</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-sm font-mono-num text-slate-600">
                Slide <strong>{currentGroup.slideNumber}</strong> / {STIMULUS_GROUPS.length}
                <span className="hidden sm:inline text-slate-400"> · </span>
                <span className="hidden sm:inline">{answeredCount}/20 terjawab</span>
              </span>

              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white text-slate-800 border border-slate-300 shadow-xs cursor-pointer"
              >
                <LayoutGrid className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                <span>Daftar Soal</span>
              </button>
            </div>
          </div>

          {/* 2-Column Workspace Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left / Main Slide Content */}
            <div className="lg:col-span-8 xl:col-span-9 space-y-6">
              {/* Slide Title Strip */}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-cyan-700">
                  <span>{currentGroup.isSharedStimulus ? 'Stimulus Bersama' : 'Stimulus Tunggal'}</span>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span className="text-slate-600 font-medium">{currentGroup.subtitle}</span>
                </div>
                <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  {currentGroup.title}
                </h1>
              </div>

              {/* Active Try Out notice banner */}
              {progress.mode === 'tryout' && !progress.tryoutSubmitted && (
                <div className="px-4 py-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs sm:text-sm">
                  <strong>Mode Simulasi Try Out Aktif:</strong> Kunci jawaban dan pembahasan disembunyikan sampai kamu menyelesaikan Try Out.
                </div>
              )}

              {/* Shared / Visual Stimulus Card (shown ONCE per slide!) */}
              {(currentGroup.stimulusText || currentGroup.visualType !== 'none') && (
                <section className="energy-card-shell-subtle" aria-label="Stimulus soal">
                  <div className="energy-card-inner-subtle p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-display font-bold text-sm sm:text-base text-[#071636]">
                        {currentGroup.isSharedStimulus
                          ? `Stimulus untuk Soal ${currentGroup.questionNumbers.join(', ')}`
                          : 'Gambar Stimulus'}
                      </span>

                      {tts.supported && currentGroup.stimulusSpeech && (
                        <div className="flex flex-wrap items-center gap-2">
                          <TTSActionButton
                            label="DENGARKAN STIMULUS"
                            active={tts.activeId === stimulusSpeechId && tts.status !== 'idle'}
                            onClick={() => tts.speak(stimulusSpeechId, currentGroup.stimulusSpeech!)}
                          />
                          <TTSControlCluster
                            supported={tts.supported}
                            status={tts.activeId === stimulusSpeechId ? tts.status : 'idle'}
                            onPause={tts.pause}
                            onResume={tts.resume}
                            onStop={tts.stop}
                          />
                        </div>
                      )}
                    </div>

                    {currentGroup.stimulusText && (
                      <div className="text-[15.5px] sm:text-[17px] leading-[1.7] text-slate-800">
                        <MathText text={currentGroup.stimulusText} />
                      </div>
                    )}

                    {currentGroup.visualType === 'q4_grid' && (
                      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2">
                        <Q4GridDiagram />
                        {currentGroup.visualCaption && (
                          <p className="text-xs text-center text-slate-500">{currentGroup.visualCaption}</p>
                        )}
                      </div>
                    )}

                    {currentGroup.visualType === 'q9_triangle_prism' && (
                      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2">
                        <Q9TriangleDiagram />
                        {currentGroup.visualCaption && (
                          <p className="text-xs text-center text-slate-500">{currentGroup.visualCaption}</p>
                        )}
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* Question Cards in this Slide (1 card for single, 3 independent cards for shared groups) */}
              <div className="space-y-6">
                {slideQuestions.map((q) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    mode={progress.mode}
                    tryoutSubmitted={progress.tryoutSubmitted}
                    userAnswer={progress.answers[q.number] ?? ''}
                    isFlagged={Boolean(progress.flagged[q.number])}
                    tts={tts}
                    onSelectAnswer={handleSelectAnswer}
                    onToggleFlag={handleToggleFlag}
                    onOpenSolution={(item) => setActiveSolution(item)}
                  />
                ))}
              </div>

              {/* Previous / Next Slide Controls */}
              <div className="pt-2 flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={currentSlideIndex === 0}
                  onClick={() => handleGoSlide(currentSlideIndex - 1)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-display font-bold text-sm bg-white text-slate-800 border border-slate-300 hover:border-blue-400 hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Sebelumnya</span>
                </button>

                {currentSlideIndex < STIMULUS_GROUPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => handleGoSlide(currentSlideIndex + 1)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-display font-bold text-sm bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white shadow-sm transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>Berikutnya</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleRequestFinish}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-display font-bold text-sm bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white shadow-sm transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>Selesai &amp; Skor IRT</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Right Sticky Navigator Panel (Desktop) */}
            <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-20">
              <NavigatorPanel
                questions={QUESTIONS}
                activeQuestionNumbers={currentGroup.questionNumbers}
                answers={progress.answers}
                flagged={progress.flagged}
                mode={progress.mode}
                tryoutSubmitted={progress.tryoutSubmitted}
                onJumpToQuestion={handleJumpToQuestion}
                onRequestReset={() => setResetConfirmOpen(true)}
                onRequestFinish={handleRequestFinish}
              />
            </aside>
          </div>
        </main>
      )}

      {/* Motivational Unique Footer per Slide */}
      <footer className="mt-auto bg-white border-t border-slate-200 py-3.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-xs sm:text-sm font-medium text-[#0c234d] italic">
            "{screen === 'results'
              ? 'Skor hari ini adalah peta jalan, bukan batas akhir. Gas terus menuju PTN impian SNBT 2027!'
              : currentGroup.footerQuote}"
          </p>
          <span className="text-[11px] font-mono-num text-slate-500 whitespace-nowrap shrink-0">
            MISTER JONAS · SNBT 2027
          </span>
        </div>
      </footer>

      {/* Mobile Navigator Drawer */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex justify-end bg-slate-950/55 backdrop-blur-xs"
          onClick={() => setMobileNavOpen(false)}
        >
          <div
            className="w-full max-w-xs h-full bg-[#f3f7fd] p-4 overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <NavigatorPanel
              questions={QUESTIONS}
              activeQuestionNumbers={currentGroup.questionNumbers}
              answers={progress.answers}
              flagged={progress.flagged}
              mode={progress.mode}
              tryoutSubmitted={progress.tryoutSubmitted}
              onJumpToQuestion={handleJumpToQuestion}
              onRequestReset={() => {
                setMobileNavOpen(false);
                setResetConfirmOpen(true);
              }}
              onRequestFinish={() => {
                setMobileNavOpen(false);
                handleRequestFinish();
              }}
              onCloseMobile={() => setMobileNavOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Modals */}
      <GuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />

      <SolutionModal
        question={activeSolution}
        userAnswer={activeSolution ? progress.answers[activeSolution.number] : undefined}
        tts={tts}
        onClose={() => setActiveSolution(null)}
      />

      <ConfirmDialog
        open={resetConfirmOpen}
        title="Reset Seluruh Progres?"
        description="Semua jawaban yang tersimpan, tanda tinjau ulang, dan sisa waktu try out akan dihapus dan kembali ke kondisi awal."
        confirmLabel="Ya, Reset Sekarang"
        confirmVariant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setResetConfirmOpen(false)}
      />

      <ConfirmDialog
        open={finishConfirmOpen}
        title="Akhiri Simulasi Try Out?"
        description={`Kamu sudah menjawab ${answeredCount} dari ${QUESTIONS.length} soal. Setelah diakhiri, kunci jawaban, pembahasan lengkap, dan estimasi skor simulasi IRT (200–800) akan ditampilkan.`}
        confirmLabel="Akhiri & Lihat Skor"
        confirmVariant="primary"
        onConfirm={handleConfirmFinishTryout}
        onCancel={() => setFinishConfirmOpen(false)}
      />
    </div>
  );
}
