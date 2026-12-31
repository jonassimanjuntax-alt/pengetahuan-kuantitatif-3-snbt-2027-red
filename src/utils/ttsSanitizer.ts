/**
 * Text-to-Speech (TTS) sanitizer & automatic language detector.
 * Guarantees no raw LaTeX tokens are ever read aloud to the learner.
 */

export function sanitizeForSpeech(input: string): string {
  let text = input;

  // Replace display/inline latex delimiters
  text = text.replace(/\$\$/g, ' ');
  text = text.replace(/\$/g, ' ');

  // Common LaTeX commands -> natural Indonesian/math pronunciation
  text = text
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1 per $2')
    .replace(/\\sqrt\{([^}]*)\}/g, 'akar kuadrat dari $1')
    .replace(/\\sqrt\[3\]\{([^}]*)\}/g, 'akar pangkat tiga dari $1')
    .replace(/\\begin\{cases\}|\\end\{cases\}/g, ' ')
    .replace(/\\begin\{bmatrix\}|\\end\{bmatrix\}/g, ' ')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\mathbf\{([^}]*)\}/g, '$1')
    .replace(/\\left|\\right/g, '')
    .replace(/\\times|\\cdot/g, ' kali ')
    .replace(/\\div/g, ' dibagi ')
    .replace(/\\le|\\leq/g, ' kurang dari atau sama dengan ')
    .replace(/\\ge|\\geq/g, ' lebih dari atau sama dengan ')
    .replace(/\\neq|\\ne/g, ' tidak sama dengan ')
    .replace(/\\iff/g, ' jika dan hanya jika ')
    .replace(/\\implies/g, ' maka ')
    .replace(/\\alpha/g, ' alfa ')
    .replace(/\\beta/g, ' beta ')
    .replace(/\\theta/g, ' teta ')
    .replace(/\\triangle|\\Delta/g, ' segitiga ')
    .replace(/\\angle/g, ' sudut ')
    .replace(/\\perp/g, ' tegak lurus ')
    .replace(/\\in/g, ' elemen ')
    .replace(/\\dots|\\cdots/g, ' dan seterusnya sampai ')
    .replace(/\^\\circ|°/g, ' derajat ')
    .replace(/\^2|²/g, ' kuadrat ')
    .replace(/\^3|³/g, ' pangkat tiga ')
    .replace(/−/g, ' minus ')
    .replace(/×/g, ' kali ')
    .replace(/÷/g, ' dibagi ')
    .replace(/≤/g, ' kurang dari atau sama dengan ')
    .replace(/≥/g, ' lebih dari atau sama dengan ')
    .replace(/≠/g, ' tidak sama dengan ')
    .replace(/√/g, ' akar dari ')
    .replace(/\\\\/g, ', ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return text;
}

/**
 * Automatically detects whether text is predominantly English or Indonesian.
 */
export function detectLanguage(text: string): 'id-ID' | 'en-US' {
  const sample = text.toLowerCase();
  const idWords = [
    'yang', 'dan', 'adalah', 'jika', 'maka', 'nilai', 'sama', 'dengan', 'bilangan',
    'tidak', 'pernyataan', 'sehingga', 'titik', 'garis', 'fungsi', 'segitiga',
    'pembahasan', 'diketahui', 'ditanyakan', 'langkah', 'jawaban', 'benar', 'salah',
  ];
  const enWords = [
    'the', 'is', 'are', 'if', 'then', 'value', 'equals', 'which', 'following',
    'number', 'function', 'line', 'point', 'triangle', 'solution', 'because',
    'therefore', 'statement', 'determine', 'find', 'suppose',
  ];

  let idScore = 0;
  let enScore = 0;
  const tokens = sample.split(/[^a-z]+/).filter(Boolean);
  for (const tok of tokens) {
    if (idWords.includes(tok)) idScore++;
    if (enWords.includes(tok)) enScore++;
  }

  return enScore > idScore + 2 ? 'en-US' : 'id-ID';
}

/**
 * Selects the most natural available SpeechSynthesis voice for the detected language.
 */
export function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  lang: 'id-ID' | 'en-US'
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const prefix = lang === 'id-ID' ? 'id' : 'en';
  const candidates = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  if (candidates.length === 0) {
    return voices.find((v) => v.default) || voices[0];
  }

  // Prefer natural/neural/Google/Microsoft voices over robotic defaults
  const scoreVoice = (v: SpeechSynthesisVoice) => {
    const name = v.name.toLowerCase();
    let score = 0;
    if (v.lang.toLowerCase() === lang.toLowerCase()) score += 5;
    if (name.includes('natural')) score += 10;
    if (name.includes('neural')) score += 9;
    if (name.includes('google')) score += 8;
    if (name.includes('gadis') || name.includes('ardi')) score += 7;
    if (name.includes('damayanti')) score += 6;
    if (name.includes('microsoft')) score += 4;
    if (v.localService) score += 1;
    return score;
  };

  return [...candidates].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
}
