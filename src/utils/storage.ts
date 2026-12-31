import type { PersistedProgress } from '../types/quiz';

export const STORAGE_KEY = 'pk_gacor_mister_jonas_3_snbt_2027_v1';
export const DEFAULT_TRYOUT_SECONDS = 30 * 60; // 30 minutes tailored for 20 HOTS questions

export function createInitialProgress(): PersistedProgress {
  return {
    version: 1,
    mode: 'practice',
    activeSlideIndex: 0,
    answers: {},
    flagged: {},
    tryoutRemainingSec: DEFAULT_TRYOUT_SECONDS,
    tryoutSubmitted: false,
    tryoutStarted: false,
    updatedAt: Date.now(),
  };
}

export function loadProgress(): PersistedProgress {
  if (typeof window === 'undefined') return createInitialProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    if (parsed.version !== 1) return createInitialProgress();
    return {
      version: 1,
      mode: parsed.mode === 'tryout' ? 'tryout' : 'practice',
      activeSlideIndex:
        typeof parsed.activeSlideIndex === 'number' && parsed.activeSlideIndex >= 0
          ? parsed.activeSlideIndex
          : 0,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flagged: parsed.flagged && typeof parsed.flagged === 'object' ? parsed.flagged : {},
      tryoutRemainingSec:
        typeof parsed.tryoutRemainingSec === 'number' && parsed.tryoutRemainingSec >= 0
          ? parsed.tryoutRemainingSec
          : DEFAULT_TRYOUT_SECONDS,
      tryoutSubmitted: Boolean(parsed.tryoutSubmitted),
      tryoutStarted: Boolean(parsed.tryoutStarted),
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: PersistedProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...progress, updatedAt: Date.now() })
    );
  } catch {
    // Ignore storage quota or private mode issues safely
  }
}

export function clearProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors safely
  }
}
