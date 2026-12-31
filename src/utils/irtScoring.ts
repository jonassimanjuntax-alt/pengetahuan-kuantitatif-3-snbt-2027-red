import type { DomainStat, IRTParams, IRTResult, MathDomain, QuestionItem } from '../types/quiz';

/**
 * Evaluates correctness of a user's response for any question type.
 */
export function isAnswerCorrect(question: QuestionItem, userAnswer?: string): boolean {
  if (!userAnswer || userAnswer.trim() === '') return false;
  if (question.type === 'short_answer') {
    const normalizedUser = userAnswer.trim().replace(',', '.');
    const normalizedKey = question.correctAnswer.trim().replace(',', '.');
    return normalizedUser === normalizedKey;
  }
  return userAnswer.trim().toUpperCase() === question.correctAnswer.trim().toUpperCase();
}

/**
 * 3-Parameter Logistic (3PL) Item Response Theory probability function.
 * P(correct | theta) = c + (1 - c) / (1 + exp(-a * (theta - b)))
 */
export function probability3PL(theta: number, params: IRTParams): number {
  const { a, b, c } = params;
  const exponent = Math.max(-30, Math.min(30, -a * (theta - b)));
  return c + (1 - c) / (1 + Math.exp(exponent));
}

/**
 * Transforms latent ability theta into the SNBT-like simulated scale [200, 800].
 * Uses smooth linear-clamped mapping centered at 500 with SD ~105 so:
 * - theta = -2.85 -> ~200
 * - theta =  0.00 ->  500
 * - theta = +2.85 -> ~800
 */
export function thetaToScaleScore(theta: number): number {
  const raw = 500 + theta * 112;
  const clamped = Math.max(200, Math.min(800, raw));
  return Math.round(clamped);
}

/**
 * Standard normal prior probability density function (up to constant factor).
 */
function normalPrior(theta: number): number {
  return Math.exp(-0.5 * theta * theta);
}

/**
 * Computes Expected A Posteriori (EAP) ability estimate theta and posterior SD
 * using Gauss-like uniform quadrature over [-4, +4] with 81 nodes.
 */
export function estimateThetaEAP(
  items: Array<{ irt: IRTParams; isCorrect: boolean; isAnswered: boolean }>
): { theta: number; standardError: number } {
  const answeredItems = items.filter((item) => item.isAnswered);
  if (answeredItems.length === 0) {
    return { theta: -2.7, standardError: 0.99 };
  }

  const numNodes = 81;
  const minTheta = -4.0;
  const maxTheta = 4.0;
  const step = (maxTheta - minTheta) / (numNodes - 1);

  let maxLogPost = -Infinity;
  const logPosts: number[] = [];
  const nodes: number[] = [];

  for (let i = 0; i < numNodes; i++) {
    const theta = minTheta + i * step;
    nodes.push(theta);
    let logPost = Math.log(normalPrior(theta));

    for (const item of answeredItems) {
      const p = probability3PL(theta, item.irt);
      const safeP = Math.max(1e-7, Math.min(1 - 1e-7, p));
      logPost += item.isCorrect ? Math.log(safeP) : Math.log(1 - safeP);
    }

    logPosts.push(logPost);
    if (logPost > maxLogPost) maxLogPost = logPost;
  }

  let weightSum = 0;
  let weightedTheta = 0;
  const weights: number[] = [];

  for (let i = 0; i < numNodes; i++) {
    const w = Math.exp(logPosts[i] - maxLogPost);
    weights.push(w);
    weightSum += w;
    weightedTheta += w * nodes[i];
  }

  const eapTheta = weightSum > 0 ? weightedTheta / weightSum : 0;

  // Apply gentle penalty when many items are left unanswered so leaving
  // 19 items blank and getting 1 lucky item right does not inflate the score.
  const completionRatio = answeredItems.length / Math.max(1, items.length);
  const effectiveTheta =
    completionRatio < 1
      ? eapTheta * completionRatio + -2.65 * (1 - completionRatio)
      : eapTheta;

  // All wrong check -> floor near lower bound
  const allWrong = answeredItems.every((i) => !i.isCorrect);
  const allRight =
    answeredItems.length === items.length &&
    answeredItems.every((i) => i.isCorrect);

  let finalTheta = effectiveTheta;
  if (allWrong && completionRatio > 0) {
    finalTheta = Math.min(effectiveTheta, -2.35);
  } else if (allRight) {
    finalTheta = Math.max(effectiveTheta, 2.55);
  }

  let varianceSum = 0;
  for (let i = 0; i < numNodes; i++) {
    const diff = nodes[i] - eapTheta;
    varianceSum += weights[i] * diff * diff;
  }
  const se = weightSum > 0 ? Math.sqrt(varianceSum / weightSum) : 1.0;

  return {
    theta: Math.max(-3.5, Math.min(3.5, finalTheta)),
    standardError: Math.round(se * 100) / 100,
  };
}

function getAbilityLevel(score: number): string {
  if (score >= 720) return 'Sangat Unggul (Siap Target PTN Top)';
  if (score >= 630) return 'Unggul (Fondasi HOTS Kuat)';
  if (score >= 540) return 'Menengah Atas (Perlu Tajamkan Strategi Cepat)';
  if (score >= 450) return 'Berkembang (Kuasai Konsep Inti & Eliminasi)';
  if (score >= 350) return 'Dasar (Bangun Konsistensi Latihan Bertahap)';
  return 'Awal (Fokus Pemahaman Konsep & Penalaran)';
}

function buildRecommendations(domainStats: DomainStat[], unansweredCount: number): string[] {
  const recs: string[] = [];

  if (unansweredCount > 0) {
    recs.push(
      `Masih terdapat ${unansweredCount} soal yang belum dijawab. Biasakan manajemen waktu maksimal 1–1,5 menit per soal dan selalu isi jawaban sebelum waktu habis karena tidak ada pengurangan skor langsung pada simulasi ini.`
    );
  }

  const weakDomains = [...domainStats]
    .filter((d) => d.accuracy < 60)
    .sort((a, b) => a.accuracy - b.accuracy);

  if (weakDomains.length > 0) {
    const topWeak = weakDomains.slice(0, 2).map((d) => `${d.domain} (${d.accuracy}%)`);
    recs.push(
      `Prioritaskan pendalaman materi pada domain ${topWeak.join(' dan ')}. Ulangi pembahasan formal dan latih pola smart solution untuk mengenali jebakan tipe soal tersebut.`
    );
  } else {
    recs.push(
      'Penguasaan lintas domain sudah sangat solid! Tantang diri untuk memangkas waktu pengerjaan dengan teknik estimasi, uji batas ekstrem, dan kombinasi linear langsung.'
    );
  }

  const strongDomains = domainStats.filter((d) => d.accuracy >= 80);
  if (strongDomains.length > 0) {
    recs.push(
      `Pertahankan performa tinggi pada domain ${strongDomains.map((d) => d.domain).join(', ')} sebagai lumbung poin utama saat hari ujian.`
    );
  }

  recs.push(
    'Khusus soal Kecukupan Data (nomor 19–20) dan Perbandingan P vs Q (nomor 15–17), ingat bahwa jawaban "TIDAK secara pasti" tetap tergolong informasi yang cukup.'
  );

  return recs;
}

/**
 * Main IRT evaluation entry point for Try Out and Practice reports.
 */
export function evaluateIRT(
  questions: QuestionItem[],
  answers: Record<number, string>
): IRTResult {
  const questionDetails = questions.map((q) => {
    const raw = answers[q.number] ?? '';
    const isAnswered = raw.trim().length > 0;
    const isCorrect = isAnswerCorrect(q, raw);
    return { q, userAnswer: raw.trim(), isAnswered, isCorrect };
  });

  const correctCount = questionDetails.filter((d) => d.isCorrect).length;
  const unansweredCount = questionDetails.filter((d) => !d.isAnswered).length;
  const wrongCount = questions.length - correctCount - unansweredCount;
  const accuracyPercent =
    questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  const { theta, standardError } = estimateThetaEAP(
    questionDetails.map((d) => ({
      irt: d.q.irt,
      isCorrect: d.isCorrect,
      isAnswered: d.isAnswered,
    }))
  );

  const score = thetaToScaleScore(theta);

  // Aggregate per domain
  const domainMap = new Map<MathDomain, DomainStat>();
  for (const d of questionDetails) {
    const existing = domainMap.get(d.q.domain) ?? {
      domain: d.q.domain,
      total: 0,
      correct: 0,
      wrong: 0,
      unanswered: 0,
      accuracy: 0,
    };
    existing.total += 1;
    if (d.isCorrect) existing.correct += 1;
    else if (!d.isAnswered) existing.unanswered += 1;
    else existing.wrong += 1;
    domainMap.set(d.q.domain, existing);
  }

  const domainStats: DomainStat[] = Array.from(domainMap.values()).map((ds) => ({
    ...ds,
    accuracy: ds.total > 0 ? Math.round((ds.correct / ds.total) * 100) : 0,
  }));

  return {
    theta: Math.round(theta * 100) / 100,
    standardError,
    score,
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions: questions.length,
    accuracyPercent,
    domainStats,
    abilityLevel: getAbilityLevel(score),
    recommendations: buildRecommendations(domainStats, unansweredCount),
    questionResults: questionDetails.map((d) => ({
      number: d.q.number,
      domain: d.q.domain,
      typeLabel: d.q.typeLabel,
      userAnswer: d.userAnswer,
      correctAnswer: d.q.correctAnswer,
      isCorrect: d.isCorrect,
      isAnswered: d.isAnswered,
      irt: d.q.irt,
      probAtTheta: Math.round(probability3PL(theta, d.q.irt) * 100) / 100,
    })),
  };
}
