// Zero-dependency Speaking Fluency, WPM & Multi-Language Filler-Word Analyzer
// MIT License — CodeAustral OSS (https://github.com/codeaustral-oss/speaking-fluency-timer)

export const EXAM_PRESETS = {
  ielts_part2: { id: "ielts_part2", label: "IELTS Part 2 (Cue Card)", prepSec: 60, speakSec: 120, targetWpm: [125, 160] },
  toefl_q1:    { id: "toefl_q1",    label: "TOEFL Independent Q1",    prepSec: 15, speakSec: 45,  targetWpm: [130, 165] },
  dele_mono:   { id: "dele_mono",   label: "DELE B2/C1 Monólogo",     prepSec: 60, speakSec: 180, targetWpm: [120, 155] },
  star_job:    { id: "star_job",    label: "STAR Job Interview",      prepSec: 15, speakSec: 90,  targetWpm: [125, 155] },
  pitch_60:    { id: "pitch_60",    label: "60-Second Pitch",         prepSec: 10, speakSec: 60,  targetWpm: [130, 160] },
};

export const FILLER_PATTERNS = {
  en: ["um", "uh", "erm", "hmm", "like", "you know", "i mean", "actually", "basically", "literally", "sort of", "kind of"],
  es: ["eh", "emm", "este", "o sea", "bueno", "digamos", "tipo", "entonces", "pues", "la verdad"],
  pt: ["tipo", "né", "então", "assim", "meio que", "basicamente", "sabe", "aí", "éé"],
};

export const PRACTICE_PROMPTS = {
  en: [
    "Describe a skill you taught yourself that changed how you work. Explain how you practiced it and what results you saw.",
    "Talk about a difficult decision you had to make under time pressure. What options did you weigh and what happened?",
    "Describe a place in your city that visitors rarely notice, and explain why it matters to locals.",
    "Explain a complex topic from your field to a curious teenager in under two minutes.",
  ],
  es: [
    "Describe un proyecto difícil que sacaste adelante con pocos recursos. ¿Qué obstáculos surgieron y qué aprendiste?",
    "¿Debería ser obligatorio aprender inteligencia artificial en la escuela secundaria? Argumenta tu postura con ejemplos.",
    "Cuenta una experiencia de viaje o mudanza que cambió tu forma de ver el mundo.",
  ],
  pt: [
    "Descreva uma habilidade que você aprendeu na prática e como ela melhorou sua rotina profissional.",
    "Quais são os maiores desafios do trabalho remoto a longo prazo? Defenda seu ponto de vista com exemplos.",
    "Fale sobre uma decisão difícil que você tomou sob pressão e o que faria diferente hoje.",
  ],
};

/**
 * Analyze a spoken transcript for speaking rate (WPM), filler density, and lexical diversity.
 */
export function analyzeSpeechTranscript(transcript = "", durationSec = 60, lang = "en") {
  const safeLang = FILLER_PATTERNS[lang] ? lang : "en";
  const safeDuration = Math.max(1, Number(durationSec) || 1);
  const cleaned = String(transcript || "").trim();
  const tokens = cleaned
    .toLowerCase()
    .replace(/[^\p{L}\p{N}'’\s-]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);

  const wordCount = tokens.length;
  const uniqueWords = new Set(tokens).size;
  const wpm = Math.round((wordCount / safeDuration) * 60);
  const lexicalDiversity = wordCount > 0 ? Math.round((uniqueWords / wordCount) * 100) : 0;

  // Match single-word and multi-word fillers cleanly on word boundaries
  const normalized = ` ${tokens.join(" ")} `;
  const fillerBreakdown = {};
  let fillerCount = 0;
  for (const phrase of FILLER_PATTERNS[safeLang]) {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(?<=\\s)${escaped}(?=\\s)`, "gi");
    const hits = normalized.match(re);
    if (hits && hits.length > 0) {
      fillerBreakdown[phrase] = hits.length;
      fillerCount += hits.length;
    }
  }

  const fillerRatePct = wordCount > 0 ? Math.round((fillerCount / wordCount) * 1000) / 10 : 0;

  let pacingBand = "on_target";
  if (wordCount === 0) pacingBand = "silent";
  else if (wpm < 110) pacingBand = "slow";
  else if (wpm > 165) pacingBand = "fast";

  // Simple transparent fluency score (0-100) combining pacing, low filler density, and lexical richness
  let fluencyScore = 0;
  if (wordCount >= 10) {
    const pacePenalty = wpm < 115 ? Math.min(30, (115 - wpm) * 0.6) : wpm > 165 ? Math.min(25, (wpm - 165) * 0.5) : 0;
    const fillerPenalty = Math.min(35, fillerRatePct * 4.5);
    const vocabBonus = Math.min(10, Math.max(0, (lexicalDiversity - 45) * 0.35));
    fluencyScore = Math.max(0, Math.min(100, Math.round(92 - pacePenalty - fillerPenalty + vocabBonus)));
  }

  return {
    lang: safeLang,
    durationSec: Math.round(safeDuration),
    wordCount,
    uniqueWords,
    wpm,
    pacingBand,
    fillerCount,
    fillerRatePct,
    fillerBreakdown,
    lexicalDiversity,
    fluencyScore,
  };
}
