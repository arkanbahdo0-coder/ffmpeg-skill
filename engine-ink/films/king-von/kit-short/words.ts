// King Von short · word times (frames). shortcut: evenly spaced placeholder times for the probe frame; replace with words.json from audio/voice_prep.py once the voice exists.
export type Word = { t: string; f0: number; f1: number };
const LINE_1 = "King Von and another rapper took thirty thousand dollars, jewelry and a car from a man outside a hotdog stand. At least, that's what prosecutors said.";
const spread = (text: string, f0: number, f1: number): Word[] => { const ws = text.split(" "), d = (f1 - f0) / ws.length; return ws.map((t, i) => ({ t, f0: Math.round(f0 + i * d), f1: Math.round(f0 + (i + 1) * d) })); };
/** chunks of up to 4 words; a chunk also ends at a full stop or comma */
const chunks = (ws: Word[]) => { const out: Word[][] = []; let c: Word[] = [];
  for (const w of ws) { c.push(w); if (c.length === 4 || /[.,]$/.test(w.t)) { out.push(c); c = []; } } if (c.length) out.push(c); return out; };
export const WORDS_1 = chunks(spread(LINE_1, 4, 204));
