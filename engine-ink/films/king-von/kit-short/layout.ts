// King Von short · LAYOUT: where things are and when, as plain numbers and pure functions (no three.js, no browser).
// The scene and the checkers read the same numbers. Units: metres on the street (x = right along the stand, y = up, z = towards the street / camera).
// Characters work in D (head width): 1 D = D_SCALE m.

export const FPS = 30, WIDTH = 1080, HEIGHT = 1920;
/** beat 1 (0-7 s): the hotdog stand. The full short is ~46 s; only beat 1 exists yet (probe frame). */
export const FRAMES = 210;
export const D_SCALE = 0.5;
export const m2D = (m: number) => m / D_SCALE;

// ---------- the stand (m) ----------
/** front of the stand's counter is the plane z = STAND.front; the building spans x0..x1 */
export const STAND = { x0: -3.4, x1: 3.4, front: -2.2, depth: 3.0, height: 3.3, counterH: 1.05 };
/** sidewalk from the stand to the curb; the street beyond */
export const CURB_Z = 0.5, CURB_H = 0.14;

// ---------- marks (m, on the sidewalk) ----------
export const VON_AT: [number, number] = [-0.3, -0.85];
/** the second rapper stands at the counter, his back to the camera (Lil Durk: no face before 17 s) */
export const OTHER_AT: [number, number] = [0.5, -1.5];
/** the car at the curb (centre of its footprint), nose to -x; it pulls away to the left during the beat */
export const CAR = { at: [-2.5, 1.55] as [number, number], len: 4.4, wid: 1.8, leave: [150, 210] as [number, number] };
export const carX = (F: number) => { const k = Math.min(1, Math.max(0, (F - CAR.leave[0]) / (CAR.leave[1] - CAR.leave[0]))); return CAR.at[0] - 9 * k * k; };

// ---------- the camera: one slow push towards King Von from the street side ----------
export type Shot = { pos: [number, number, number]; target: [number, number, number]; fov: number; roll: number };
const lerp3 = (a: number[], b: number[], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t] as [number, number, number];
export const standCam = (F: number): Shot => {
  // pirate example lens (50° -> 44°, slow push, small arc); camera at chest height (1.25-1.3 m) so the characters fill ~40-47 % of the frame height
  const k = Math.min(1, Math.max(0, F / (FRAMES - 1))), e = k * (1.2 - 0.2 * k);
  const pos = lerp3([0.55, 1.32, 3.6], [0.12, 1.26, 3.05], e); pos[0] += 0.2 * Math.sin(Math.PI * e);
  const target = lerp3([0.2, 0.98, -1.2], [0.08, 0.98, -1.1], e);
  return { pos, target, fov: 50 - 6 * e, roll: 1.2 * Math.sin(k * Math.PI) };
};

// ---------- overlay ----------
/** "LAUT ANKLAGE" (on the word "prosecutors"), frames */
export const OVERLAY_PROSECUTORS: [number, number] = [150, 210];
