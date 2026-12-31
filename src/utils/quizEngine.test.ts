import test from 'node:test';
import assert from 'node:assert/strict';
import { STIMULUS_GROUPS } from '../data/groups';
import { QUESTIONS } from '../data/questions';
import { getQ4Triangles } from './triangleCounter';
import { evaluateIRT, isAnswerCorrect, probability3PL, thetaToScaleScore } from './irtScoring';
import { detectLanguage, sanitizeForSpeech } from './ttsSanitizer';

test('question bank has exact 20 sequential questions and 16 groups matching PDF structure', () => {
  assert.equal(QUESTIONS.length, 20);
  assert.equal(STIMULUS_GROUPS.length, 16);

  const groupedNumbers = STIMULUS_GROUPS.flatMap((g) => g.questionNumbers);
  assert.deepEqual(
    groupedNumbers,
    Array.from({ length: 20 }, (_, i) => i + 1)
  );

  // Shared stimulus groups: Q6-8 and Q9-11
  const groupA = STIMULUS_GROUPS.find((g) => g.groupId === 'slide-06');
  const groupB = STIMULUS_GROUPS.find((g) => g.groupId === 'slide-07');
  assert.deepEqual(groupA?.questionNumbers, [6, 7, 8]);
  assert.equal(groupA?.isSharedStimulus, true);
  assert.deepEqual(groupB?.questionNumbers, [9, 10, 11]);
  assert.equal(groupB?.isSharedStimulus, true);
  assert.equal(groupB?.visualType, 'q9_triangle_prism');

  // Q4 uses image stimulus
  const slideQ4 = STIMULUS_GROUPS.find((g) => g.questionNumbers.includes(4));
  assert.equal(slideQ4?.visualType, 'q4_grid');
});

test('every slide has a unique non-empty motivational footer quote', () => {
  const quotes = STIMULUS_GROUPS.map((g) => g.footerQuote.trim());
  assert.equal(new Set(quotes).size, STIMULUS_GROUPS.length);
  for (const q of quotes) {
    assert.ok(q.length > 15, `Quote too short: ${q}`);
  }
});

test('every question has complete formal and kilat solutions and valid answer key', () => {
  for (const q of QUESTIONS) {
    assert.ok(q.solution.formal.langkah.length >= 3, `Q${q.number} needs >=3 formal steps`);
    assert.ok(q.solution.kilat.langkahCepat.length >= 2, `Q${q.number} needs >=2 fast steps`);
    assert.ok(q.solution.formalSpeech.length > 40, `Q${q.number} formal speech missing`);
    assert.ok(q.solution.kilatSpeech.length > 40, `Q${q.number} kilat speech missing`);
    if (q.type === 'short_answer') {
      assert.match(q.correctAnswer, /^\d+$/);
    } else {
      assert.ok(q.options && q.options.length >= 4, `Q${q.number} missing options`);
      assert.ok(
        q.options!.some((o) => o.id === q.correctAnswer),
        `Q${q.number} key ${q.correctAnswer} not found in options`
      );
    }
  }
});

test('Q4 exact algorithmic triangle enumeration matches answer key (30)', () => {
  const triangles = getQ4Triangles();
  assert.equal(triangles.length, 30);
  const q4 = QUESTIONS.find((q) => q.number === 4)!;
  assert.equal(q4.correctAnswer, 'D');
  const keyOpt = q4.options!.find((o) => o.id === 'D');
  assert.equal(keyOpt?.label, '$30$');
});

test('key HOTS questions mathematical sanity checks', () => {
  // Q1: sqrt(4*18+9)/15 = 9/15 = 3/5; k=-3; sqrt(18+6+1)-(-3) = 8
  const d = 18;
  const k = -3;
  assert.equal(Math.sqrt(4 * d + 9) / 15, 3 / 5);
  assert.equal(k * k - 2 * k, d - 3);
  assert.equal(Math.sqrt(d - 2 * k + 1) - k, 8);

  // Q9-Q11: Q(1,2), R(7,10), P(9,1)
  const qr = Math.hypot(7 - 1, 10 - 2);
  assert.equal(qr, 10);
  const distPtoQR = Math.abs(4 * 9 - 3 * 1 + 2) / Math.hypot(4, -3);
  assert.equal(distPtoQR, 7);
  const areaPQR = 0.5 * qr * distPtoQR;
  assert.equal(areaPQR, 35);
  assert.equal(210 / areaPQR, 6);

  // Q18: N = 144
  assert.equal(isAnswerCorrect(QUESTIONS[17], '144'), true);
  assert.equal(isAnswerCorrect(QUESTIONS[17], '145'), false);

  // Q16: P(e) = (e+2)(4-e) < 9 for all positive even e
  for (const e of [2, 4, 6, 8, 10, 100]) {
    assert.ok((e + 2) * (4 - e) < 9);
  }
});

test('IRT 3PL EAP scoring strictly respects [200, 800] bounds and monotonicity', () => {
  assert.ok(thetaToScaleScore(-10) === 200);
  assert.ok(thetaToScaleScore(10) === 800);
  assert.ok(probability3PL(0, { a: 1.5, b: 0, c: 0.2 }) > 0.59 && probability3PL(0, { a: 1.5, b: 0, c: 0.2 }) < 0.61);

  const blankRes = evaluateIRT(QUESTIONS, {});
  assert.ok(blankRes.score >= 200 && blankRes.score <= 800);
  assert.equal(blankRes.unansweredCount, 20);
  assert.equal(blankRes.correctCount, 0);

  const allWrong: Record<number, string> = {};
  for (const q of QUESTIONS) {
    allWrong[q.number] = q.type === 'short_answer' ? '999' : q.correctAnswer === 'A' ? 'B' : 'A';
  }
  const wrongRes = evaluateIRT(QUESTIONS, allWrong);
  assert.ok(wrongRes.score >= 200 && wrongRes.score <= 320);

  const halfCorrect: Record<number, string> = {};
  QUESTIONS.forEach((q, idx) => {
    halfCorrect[q.number] =
      idx % 2 === 0
        ? q.correctAnswer
        : q.type === 'short_answer'
        ? '999'
        : q.correctAnswer === 'A'
        ? 'B'
        : 'A';
  });
  const halfRes = evaluateIRT(QUESTIONS, halfCorrect);

  const allCorrect: Record<number, string> = {};
  for (const q of QUESTIONS) allCorrect[q.number] = q.correctAnswer;
  const perfectRes = evaluateIRT(QUESTIONS, allCorrect);

  assert.ok(wrongRes.score < halfRes.score, 'Half correct must score higher than all wrong');
  assert.ok(halfRes.score < perfectRes.score, 'All correct must score higher than half correct');
  assert.ok(perfectRes.score >= 750 && perfectRes.score <= 800, `Expected high score, got ${perfectRes.score}`);
});

test('TTS sanitizer strips raw LaTeX and auto-detects language accurately', () => {
  const cleaned = sanitizeForSpeech('Jika $\\frac{\\sqrt{x^2 + 1}}{4} \\ge \\alpha$, maka nilai $x$?');
  assert.ok(!cleaned.includes('\\frac'));
  assert.ok(!cleaned.includes('\\sqrt'));
  assert.ok(!cleaned.includes('$'));
  assert.ok(cleaned.includes('akar kuadrat dari'));
  assert.ok(cleaned.includes('alfa'));

  assert.equal(detectLanguage('Tentukan nilai x jika fungsi tersebut melalui titik P.'), 'id-ID');
  assert.equal(detectLanguage('Find the value of the function if the line passes through the point.'), 'en-US');
});
