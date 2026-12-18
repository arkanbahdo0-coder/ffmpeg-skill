// King Von short · LAYOUT: where things are and when, as plain numbers and pure functions (no three.js, no browser).
// The scene and the checkers read the same numbers. Units: metres (x = right along the stand, y = up, z = towards the street).
// Characters work in D (head width): 1 D = D_SCALE m. Times: frames at 30 fps, cut on the sentence borders of voice take 1 (words.ts).

export const FPS = 30, WIDTH = 1080, HEIGHT = 1920;
export const FRAMES = 1230;
export const D_SCALE = 0.5;
export const m2D = (m: number) => m / D_SCALE;

// ---------- sets (m) ----------
/** the stand: front of the counter is the plane z = STAND.front; the building spans x0..x1 */
export const STAND = { x0: -3.4, x1: 3.4, front: -2.2, depth: 3.0, height: 3.3, counterH: 1.05 };
export const CURB_Z = 0.5, CURB_H = 0.14;
/** the night street: a block of shopfronts further down the same street (x < -14), camera looking down the street (-x) */
export const STREET = { x0: -46, x1: -14, shopZ: -3.2, farZ: 9.5 };
export const POLICE = { at: [-27.5, 2.2] as [number, number] };
/** the courtroom: a closed room far from the street (centre COURT, floor y = 0) */
export const COURT = { at: [70, 0] as [number, number], w: 11, d: 13, h: 4.6, platform: 0.55, benchZ: -4.6 };
/** the counsel table in the courtroom (centre, m in world space) and its height */
export const TABLE = { at: [70.6, 1.0] as [number, number], h: 0.78, w: 2.2, d: 0.9 };

// ---------- marks (m) ----------
export const VON_AT: [number, number] = [-0.3, -0.85];
export const OTHER_AT: [number, number] = [0.5, -1.5];
/** the man from the charge (no name in the sources): by the car, left of the stand */
export const MAN_AT: [number, number] = [-1.9, 0.0];
/** the judge stands behind the bench on the platform */
export const JUDGE_AT: [number, number] = [70, -5.15];
export const CAR = { at: [-2.5, 1.55] as [number, number], len: 4.4, wid: 1.8 };

// ---------- shots ----------
export type SetName = "stand" | "street" | "court";
export type Hour = "afternoon" | "night" | "dawn";
export type Shot = { pos: [number, number, number]; target: [number, number, number]; fov: number; roll: number };
type ShotDef = { f0: number; f1: number; set: SetName; hour: Hour; toNight?: boolean; a: Shot; b: Shot };
const S = (pos: [number, number, number], target: [number, number, number], fov = 46, roll = 0): Shot => ({ pos, target, fov, roll });
/** the first frame's camera; the last shot ends on it again (loop) */
const OPEN = S([0.55, 1.32, 3.6], [0.2, 0.98, -1.2], 50, 0);
export const SHOTS: ShotDef[] = [
  { f0: 0, f1: 100, set: "stand", hour: "afternoon", a: OPEN, b: S([0.3, 1.28, 3.2], [0.12, 0.98, -1.15], 46, 0.6) },
  { f0: 100, f1: 200, set: "stand", hour: "afternoon", a: S([-1.25, 1.25, 0.4], [-0.25, 1.05, -0.9], 46), b: S([-1.0, 1.22, 0.25], [-0.25, 1.1, -0.9], 42, -0.8)   /* sidewalk side: the parked car is at z 0.65-2.45 */ },
  { f0: 200, f1: 267, set: "stand", hour: "afternoon", a: S([1.6, 1.3, 2.6], [0.0, 1.0, -1.2], 46), b: S([1.35, 1.28, 2.3], [0.0, 1.02, -1.2], 43) },
  { f0: 267, f1: 399, set: "stand", hour: "afternoon", a: S([-4.4, 1.2, 2.3], [-1.9, 0.85, 0.0], 48), b: S([-4.0, 1.1, 1.8], [-1.9, 0.75, 0.0], 42, 0.8) },
  { f0: 399, f1: 487, set: "court", hour: "afternoon", a: S([70.3, 2.0, -1.4], [70, 2.05, -5.0], 46), b: S([70.15, 2.02, -2.3], [70, 2.1, -5.0], 42) },
  { f0: 487, f1: 560, set: "court", hour: "afternoon", a: S([71.5, 1.7, 2.4], [70.6, 0.8, 1.0], 44), b: S([71.25, 1.6, 2.15], [70.6, 0.8, 1.0], 40, -1) },
  { f0: 560, f1: 650, set: "stand", hour: "afternoon", a: S([0.9, 1.28, 2.2], [0.5, 1.05, -1.5], 44), b: S([0.75, 1.27, 1.7], [0.5, 1.1, -1.5], 40) },
  { f0: 650, f1: 710, set: "stand", hour: "afternoon", a: S([-0.6, 1.42, 0.9], [0.5, 1.38, -1.5], 40), b: S([-0.5, 1.42, 0.75], [0.5, 1.4, -1.5], 38) },
  { f0: 710, f1: 766, set: "stand", hour: "afternoon", toNight: true, a: S([0.9, 1.38, 1.6], [-0.3, 1.28, -0.85], 44), b: S([0.75, 1.4, 1.2], [-0.3, 1.33, -0.85], 40) },
  { f0: 766, f1: 840, set: "street", hour: "night", a: S([-16, 1.35, 3.6], [-30, 1.4, 1.0], 52), b: S([-17.5, 1.3, 3.4], [-30, 1.3, 1.0], 50) },
  { f0: 840, f1: 983, set: "street", hour: "night", a: S([-22.5, 1.2, 4.2], [-27.5, 1.0, 1.8], 46), b: S([-23.4, 1.15, 3.9], [-27.5, 1.0, 1.6], 42, 0.8) },
  { f0: 983, f1: 1075, set: "court", hour: "afternoon", a: S([70, 1.7, 3.5], [70, 1.9, -5.0], 50), b: S([70, 1.8, 1.3], [70, 1.95, -5.0], 44) },
  { f0: 1075, f1: FRAMES, set: "stand", hour: "afternoon", a: S([0.1, 1.24, 2.9], [0.05, 0.98, -1.1], 42), b: OPEN },
];
export const shotAt = (F: number) => SHOTS.find((s) => F >= s.f0 && F < s.f1) ?? SHOTS[SHOTS.length - 1];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: number[], b: number[], t: number) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)] as [number, number, number];
/** camera at frame F: inside each shot a slow eased move from a to b (it never stands still) */
export const cam = (F: number): Shot => {
  const s = shotAt(F), k = Math.min(1, Math.max(0, (F - s.f0) / (s.f1 - 1 - s.f0))), e = k * (1.15 - 0.15 * k);
  return { pos: lerp3(s.a.pos, s.b.pos, e), target: lerp3(s.a.target, s.b.target, e), fov: lerp(s.a.fov, s.b.fov, e), roll: lerp(s.a.roll, s.b.roll, e) };
};
/** light at frame F: one hour, or a blend afternoon -> night inside a toNight shot */
export const hourAt = (F: number): { a: Hour; b?: Hour; k?: number } => {
  const s = shotAt(F); return s.toNight ? { a: "afternoon", b: "night", k: Math.min(1, Math.max(0, (F - s.f0) / (s.f1 - s.f0))) } : { a: s.hour };
};

// ---------- timed events (frames) ----------
/** the car pulls away to the left at the end of shot 2; parked again in the last shot (loop) */
export const carX = (F: number) => { if (F >= 1075) return CAR.at[0]; const k = Math.min(1, Math.max(0, (F - 140) / 60)); return CAR.at[0] - 9 * k * k; };
export const EV = {
  cashLift: [20, 30] as [number, number],
  shot: 316,          // "shot" in "The man was shot in the leg": a flash, the man grabs his leg
  gavel: 442,         // "cause" (word starts at f439)
  folderSlam: 494, stampSlide: [506, 530] as [number, number],
  durkTurns: [566, 584] as [number, number],
  police: 848,        // "Police arrested a man"
};
/** on-screen overlays (the user's list); text is the user's wording */
export const OVERLAYS: { f0: number; f1: number; text: string; kind: "stamp" | "date" }[] = [
  { f0: 225, f1: 267, text: "LAUT ANKLAGE", kind: "stamp" },
  { f0: 369, f1: 399, text: "Anklage: Mordversuch", kind: "stamp" },
  { f0: 608, f1: 705, text: "Oktober 2022", kind: "date" },
  { f0: 770, f1: 840, text: "6. November 2020, Atlanta", kind: "date" },
  { f0: 995, f1: 1075, text: "No verdict", kind: "stamp" },
];
