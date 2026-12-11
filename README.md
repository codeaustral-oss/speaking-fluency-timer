# Speaking Fluency Timer & WPM / Filler-Word Analyzer

[![CI](https://github.com/codeaustral-oss/speaking-fluency-timer/actions/workflows/ci.yml/badge.svg)](https://github.com/codeaustral-oss/speaking-fluency-timer/actions/workflows/ci.yml)

**Live Practice Booth:** https://codeaustral-oss.github.io/speaking-fluency-timer/

Zero-dependency browser speaking timer and transcript analyzer built for **IELTS Part 2**, **TOEFL Independent Speaking**, **DELE B2/C1**, and **STAR job interviews**.

## Features

- **Real Exam Timers:** One-click Prep → Speak transitions with gentle Web Audio cues (`IELTS 1m+2m`, `TOEFL 15s+45s`, `DELE 1m+3m`, `STAR 15s+90s`, `60s Pitch`).
- **Live Browser Transcription:** Uses the built-in Web Speech API (Chrome, Edge, Safari) with zero API keys — or paste any speech transcript to analyze immediately.
- **Pacing & Filler-Word Analysis (EN / ES / PT):** Measures Words Per Minute (target `120–160 WPM`), detects single- and multi-word fillers (`um`, `you know`, `actually`, `o sea`, `este`, `tipo`, `né`), calculates vocabulary diversity, and exports a Markdown session report.

## JavaScript Library Usage

```js
import { analyzeSpeechTranscript } from "./calc.mjs";

const metrics = analyzeSpeechTranscript(
  "Um last year I taught myself SQL because you know our team needed faster reports...",
  30,
  "en",
);
console.log(metrics.wpm, metrics.fillerBreakdown, metrics.fluencyScore);
```

## Run Unit Tests

```bash
node --test
```

## Related

- Want an interactive AI speaking coach that holds real conversations and gives instant pronunciation & grammar feedback? Try **[TalkMaestro](https://talkmaestro.com/)**.

## License

MIT © [CodeAustral](https://codeaustral.com/)
