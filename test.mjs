import test from "node:test";
import assert from "node:assert/strict";
import { analyzeSpeechTranscript, EXAM_PRESETS } from "./calc.mjs";

test("computes WPM, filler words and fluency score on English IELTS sample", () => {
  const text =
    "Um last year I taught myself SQL because you know our team needed faster inventory reports. " +
    "Every morning I practiced queries for twenty minutes and actually built a small dashboard " +
    "that saved five hours per week across three restaurants. It gave me real confidence under pressure.";
  const res = analyzeSpeechTranscript(text, 20, "en");
  assert.ok(res.wordCount >= 40);
  assert.equal(res.fillerBreakdown["um"], 1);
  assert.equal(res.fillerBreakdown["you know"], 1);
  assert.equal(res.fillerBreakdown["actually"], 1);
  assert.equal(res.fillerCount, 3);
  assert.ok(res.wpm >= 120 && res.wpm <= 165);
  assert.equal(res.pacingBand, "on_target");
  assert.ok(res.fluencyScore >= 50 && res.fluencyScore <= 100);
});

test("detects Spanish multi-word fillers cleanly", () => {
  const res = analyzeSpeechTranscript("Eh o sea creo que este proyecto funcionó muy bien digamos sin retrasos", 10, "es");
  assert.equal(res.fillerBreakdown["eh"], 1);
  assert.equal(res.fillerBreakdown["o sea"], 1);
  assert.equal(res.fillerBreakdown["este"], 1);
  assert.equal(res.fillerBreakdown["digamos"], 1);
  assert.equal(res.fillerCount, 4);
});

test("presets include IELTS Part 2 (60s prep, 120s speak)", () => {
  assert.equal(EXAM_PRESETS.ielts_part2.prepSec, 60);
  assert.equal(EXAM_PRESETS.ielts_part2.speakSec, 120);
});
