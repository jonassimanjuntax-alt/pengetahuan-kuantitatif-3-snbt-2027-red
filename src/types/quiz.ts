export type QuestionType =
  | 'multiple_choice'
  | 'complex_mc'
  | 'comparison_pq'
  | 'short_answer'
  | 'data_sufficiency';

export type AppMode = 'practice' | 'tryout';

export type MathDomain =
  | 'Aljabar & Fungsi'
  | 'Geometri & Koordinat'
  | 'Bilangan & Teori Bilangan'
  | 'Statistika & Data'
  | 'Trigonometri'
  | 'Barisan & Deret';

export interface IRTParams {
  /** Daya pembeda (discrimination parameter a) */
  a: number;
  /** Tingkat kesulitan (difficulty parameter b, sekitar -1.5 s.d. +2.5) */
  b: number;
  /** Parameter tebakan (pseudo-guessing parameter c, 0 untuk isian singkat) */
  c: number;
}

export interface OptionItem {
  id: 'A' | 'B' | 'C' | 'D' | 'E';
  /** Renderable text containing inline $...$ LaTeX */
  label: string;
  /** Natural spoken Indonesian text for TTS (no raw LaTeX) */
  speechText: string;
}

export interface PQTableData {
  pLatex: string;
  qLatex: string;
  pSpeech: string;
  qSpeech: string;
  pLabel?: string;
  qLabel?: string;
}

export interface SolutionContent {
  formal: {
    diketahui: string;
    ditanyakan: string;
    konsep: string;
    langkah: string[];
    kesimpulan: string;
    analisisOpsi?: string[];
  };
  kilat: {
    strategiUtama: string;
    langkahCepat: string[];
    jebakan: string;
  };
  /** Clean spoken narration for formal solution */
  formalSpeech: string;
  /** Clean spoken narration for smart solution */
  kilatSpeech: string;
}

export interface QuestionItem {
  id: string;
  number: number;
  type: QuestionType;
  typeLabel: string;
  domain: MathDomain;
  difficultyLabel: 'Sedang-Tinggi' | 'Tinggi (HOTS)' | 'Sangat Tinggi (HOTS)';
  /** Prompt content with inline/block LaTeX ($...$ / $$...$$) */
  prompt: string;
  /** Optional statements list for PGK (1)-(4) or Data Sufficiency (1)-(2) */
  statements?: {
    index: string;
    content: string;
    speech: string;
  }[];
  /** Optional PQ table for comparison_pq items */
  pqTable?: PQTableData;
  /** Options for multiple_choice, complex_mc, comparison_pq, data_sufficiency */
  options?: OptionItem[];
  /** Hint for short answer input */
  shortAnswerHint?: string;
  /** Correct answer key ('A'..'E' or numeric string e.g. '144') */
  correctAnswer: string;
  /** Natural speech text for the question body (no raw LaTeX) */
  speechText: string;
  /** Simulated IRT 3PL parameters */
  irt: IRTParams;
  /** Comprehensive formal & smart solutions */
  solution: SolutionContent;
}

export type StimulusVisualType = 'q4_grid' | 'q9_triangle_prism' | 'none';

export interface StimulusGroup {
  groupId: string;
  slideNumber: number;
  title: string;
  /** Subtitle showing single or shared stimulus structure */
  subtitle: string;
  /** Optional shared text stimulus (for grouped questions or standalone special notation) */
  stimulusText?: string;
  /** Spoken version of stimulus text */
  stimulusSpeech?: string;
  /** Optional SVG graphic stimulus */
  visualType: StimulusVisualType;
  /** Caption under visual stimulus */
  visualCaption?: string;
  /** Whether multiple questions share this stimulus */
  isSharedStimulus: boolean;
  /** Exact question numbers in this slide */
  questionNumbers: number[];
  /** Unique witty SNBT 2027 motivational quote for this slide footer */
  footerQuote: string;
}

export interface PersistedProgress {
  version: number;
  mode: AppMode;
  activeSlideIndex: number;
  answers: Record<number, string>;
  flagged: Record<number, boolean>;
  /** For try out timer */
  tryoutRemainingSec: number;
  tryoutSubmitted: boolean;
  tryoutStarted: boolean;
  /** Last saved timestamp */
  updatedAt: number;
}

export interface DomainStat {
  domain: MathDomain;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  accuracy: number;
}

export interface IRTResult {
  theta: number;
  standardError: number;
  score: number; // Strictly 200..800
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  domainStats: DomainStat[];
  abilityLevel: string;
  recommendations: string[];
  questionResults: Array<{
    number: number;
    domain: MathDomain;
    typeLabel: string;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
    isAnswered: boolean;
    irt: IRTParams;
    probAtTheta: number;
  }>;
}
