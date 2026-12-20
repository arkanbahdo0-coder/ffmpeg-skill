// The starter film: one place, one actor, four shots (the first two joined into one camera move), 8.5 s, in a day
// look and a night look (StarterDay and StarterNight run this same file). A TEMPLATE to start a new film from: the machinery is the worked example's
// (films/mill/film.ts) cut to the minimum; the place, the actor and the shots are placeholders.
// Change for your story (marked YOURS): W (your words), the cast in the constructor, the shot list, and the light
// in looks.ts and the sets in world.ts.
// Keep: the Shot fields, the camera helpers, join(), frame()'s motion blur and dissolves, the ink pass and the grade.
import * as THREE from 'three';
import { Core, DEFAULT_GRADE, Grade } from '../../engine/core';
import { Actor, Pose } from '../../engine/cast';
import { Sky } from '../../engine/sky';
import { easeInOutCubic, easeInOutSine, easeOutBack, easeOutCubic, lerp, noise1, remap, rng, smoothstep } from '../../engine/util';
import { Puff } from '../../engine/vfx';
import { Word } from '../../types';
import { AMAZON, BODELE, Board, buildWorld, DESK, EASEL, FOREST, MARK, MOON_DIR, RANGER, SCALE, setPie, SIGN, SOIL, STUDY, World } from './world';
import { AERIAL, DESERT, EnvKind, FLASH, FOREST as FOREST_L, FOREST_DRY, GOLDEN, Look, Mode, skyLight, STUDYL, TRIM } from './looks';
import words from './words.json';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const D = 9 / 30; // a dissolve's length: 9 frames (mill round 94: the reference's are 5 to 9)
/** fov is vertical, in degrees. A 9x16 frame is 0.56 as wide as it is tall: line things up in depth, not side by side. */
export interface Cam { pos: THREE.Vector3; tgt: THREE.Vector3; fov?: number; roll?: number }

// ---------------------------------------------------------------- shots
export interface Shot {
  id: string; // a name you'll recognise in the logs
  a: number; // start and end, seconds: always from W
  b: number;
  dissolve?: boolean; // comes in on a dissolve of D (else a cut): keep them for changes of place
  look: Look;
  cam: (t: number) => Cam;
  act?: (t: number, f: Film) => void; // place the cast (f.put) and move anything that moves
  blur?: number; // motion-blur subframes at quality 1 (default 2, raised on fast moves)
  shutter?: number; // in frames; unset = adaptive (blur only on fast moves)
  shutterMax?: number; // a ceiling on the adaptive shutter: a face stays readable through a fast move
  grade?: (t: number) => Partial<Grade>; // on top of the look's grade
  aperture?: number; // depth of field (0, the default, is off); the focus is where the camera aims
  hand?: number; // the handheld wobble's strength (1 = default, 0 = locked off)
  focus?: (t: number) => number; // a focus distance override, metres
  part?: (t: number) => Shot; // set by join(): the part on screen at t, for its look, action, lens and handheld
  mix?: (t: number) => { A: Shot; B: Shot; k: number } | null; // set by join(): inside the move, both parts and how far along
}

// ---------------------------------------------------------------- joins: two shots as one camera move
// The reference's cut rate is usually far under one cut per line (the worked example's reference 5.5 to 21 a minute;
// a starter film that cuts on every line measured 36). A join turns a cut into a camera move: shot A until `at`, then
// a move of `blend` seconds into shot B, the cast switching to B's places at `at`, inside the move's motion blur.
// What reverse-video's cut detector still counts as a cut (all found by measuring, none visible on stills):
// - a move under about 0.7 s (a 0.3 s whip measured as a hard cut): keep `blend` at 0.7 to 1.4 s;
// - the light switching in one frame inside a smooth move: here the whole look blends inside the move (every light,
//   the cast's tint, the fog, bloom, depth of field and the grade), so give each shot its own look freely;
// - someone vanishing in front of the lens when the cast switch: put the same people in both shots, or keep the
//   path clear of them (`lift` cranes the camera over heads on the way);
// - a camera that turns 100 degrees or more: a slid aim point passes under the lens and the move looks at the floor;
//   `turn` turns the camera on the short arc instead. Only where the aims are far apart: turning every join made
//   more hard cuts, not fewer.
// Check a join on the measured render (scripts/cutspots.py on its work folder, or the detector's cut list), never on
// stills: three rounds of a test film "passed" on stills a few frames apart and the detector still counted the cut.
/** Two shots as one camera move into B, centred on `at` (seconds, from W). */
function join(A: Shot, B: Shot, at: number, blend = 0.9, lift = 0, turn = false): Shot {
  const cam = (t: number): Cam => {
    if (t <= at - blend / 2) return A.cam(t);
    if (t >= at + blend / 2) return B.cam(t);
    const k = easeInOutCubic(remap(t, at - blend / 2, at + blend / 2));
    const ca = A.cam(t);
    const cb = B.cam(t);
    const pos = ca.pos.clone().lerp(cb.pos, k);
    pos.y += lift * Math.sin(Math.PI * k); // a crane over heads on the way
    const da = ca.tgt.clone().sub(ca.pos);
    const db = cb.tgt.clone().sub(cb.pos);
    let tgt = ca.tgt.clone().lerp(cb.tgt, k);
    if (turn && da.angleTo(db) > 1.75) {
      // yaw on the short arc, pitch and aim distance, from the moving camera
      const la = da.length();
      const lb = db.length();
      const ya = Math.atan2(da.x, da.z);
      let dy = Math.atan2(db.x, db.z) - ya;
      while (dy > Math.PI) dy -= 2 * Math.PI;
      while (dy < -Math.PI) dy += 2 * Math.PI;
      const yaw = ya + dy * k;
      const pitch = lerp(Math.asin(da.y / la), Math.asin(db.y / lb), k);
      tgt = pos.clone().add(V(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(lerp(la, lb, k)));
    }
    return { pos, tgt, fov: lerp(ca.fov ?? 50, cb.fov ?? 50, k), roll: lerp(ca.roll ?? 0, cb.roll ?? 0, k) };
  };
  const mix = (t: number): { A: Shot; B: Shot; k: number } | null => {
    if (Math.abs(t - at) < blend / 2) return { A, B, k: easeInOutCubic(remap(t, at - blend / 2, at + blend / 2)) };
    const x = t < at ? A : B;
    return x.mix ? x.mix(t) : null;
  };
  // a joined shot can join again: part and mix look inside
  const part = (t: number): Shot => {
    const x = t < at ? A : B;
    return x.part ? x.part(t) : x;
  };
  return { ...A, id: `${A.id} + ${B.id}`, b: B.b, dissolve: A.dissolve, cam, part, mix, blur: Math.max(A.blur ?? 2, B.blur ?? 2, 3) };
}
/** Join the shot whose id starts with `id` to the one after it, in place. */
function joinAt(L: Shot[], id: string, at: number, blend = 0.9, lift = 0, turn = false) {
  const i = L.findIndex((x) => x.id.startsWith(id));
  if (i < 0 || i + 1 >= L.length) throw new Error(`starter: no shot "${id}" with a shot after it to join`);
  L.splice(i, 2, join(L[i], L[i + 1], at, blend, lift, turn));
}

// ---------------------------------------------------------------- camera helpers. mill also has bez (a curved move),
// keyPath (one camera through many keyframes) and shake (impacts): copy them from films/mill/film.ts as you need them
/** A straight move from p0 to p1 between times a and b. */
function move(t: number, a: number, b: number, p0: THREE.Vector3, p1: THREE.Vector3, ease = easeInOutCubic) {
  return p0.clone().lerp(p1, ease(remap(t, a, b)));
}
/** A slow gimbal drift: a little life in a camera that would otherwise sit still. */
function drift(p: THREE.Vector3, t: number, k = 1) {
  return p.clone().add(V(noise1(t * 0.6, 11) * 0.03 * k, noise1(t * 0.5, 12) * 0.02 * k, noise1(t * 0.55, 13) * 0.03 * k));
}
/** Handheld: a small aim and roll wobble at 2 to 6 Hz, the same angle near or far. renderShot applies it to every
 *  shot at the shot's `hand` (mill: the reference's frame-to-frame jitter is 0.5 to 2.5% of the frame's width). */
function handheld(c: Cam, t: number, k = 1) {
  const d = c.pos.distanceTo(c.tgt);
  const a = 0.006 * k;
  const yaw = (noise1(t * 2.4, 21) + 0.6 * noise1(t * 5.5, 22)) * a;
  const pitch = (noise1(t * 2.2, 23) + 0.6 * noise1(t * 4.7, 24)) * a * 0.8;
  const fw = c.tgt.clone().sub(c.pos).normalize();
  const r = fw.clone().cross(V(0, 1, 0)).normalize();
  const u = r.clone().cross(fw).normalize();
  c.tgt = c.tgt.clone().addScaledVector(r, yaw * d).addScaledVector(u, pitch * d);
  c.roll = (c.roll ?? 0) + noise1(t * 1.2, 25) * 0.005 * k;
  return c;
}

// ---------------------------------------------------------------- the word times we cut on
const WORDS = words as Word[];
function at(w: string, n = 0) {
  const hit = WORDS.filter((x) => x.w === w)[n];
  if (!hit) throw new Error(`sahara: "${w}" (#${n}) is not in words.json: update W in film.ts`);
  return hit.s;
}
const W = {
  open: 0,
  dead: at('dead'),
  feeding: at('feeding'),
  this_: at('This'),
  thousands: at('Thousands'),
  giant: at('giant'),
  now: at('Now'),
  fossil: at('fossil'),
  powder: at('powder'),
  two: at('Two'),
  funnel: at('funnel'),
  on: at('On'),
  launches: at('launches'),
  tons: at('tons'),
  trade: at('trade') - 0.16,
  carry: at('carry'),
  atlantic: at('Atlantic'),
  now2: at('Now', 1),
  butterfly: at('butterfly'),
  most: at('Most'),
  starved: at('starved'),
  rain: at('rain'),
  washing: at('washing'),
  satellites: at('Satellites'),
  carrying: at('carrying'),
  roughly: at('roughly'),
  washes: at('washes'),
  one: at('One'),
  half: at('half'),
  this2: at('this', 0),
  just: at('just'),
  so: at('So'),
  what: at('what', 0),
  wet: at('Wet'),
  less: at('less'),
  next: at('next'),
  refill: at('Refill'),
  forests: at("forest's"),
  slowly: at('slowly'),
  desert: at('desert'),
  and_: at('and', 2),
  dead2: at('dead', 1),
  end: WORDS[WORDS.length - 1].e + 0.45,
};
export const DURATION = W.end;

function mouth(t: number) {
  for (const x of WORDS) {
    if (t < x.s - 0.03 || t >= x.e) continue;
    const k = Math.floor((t - x.s + 0.03) * 15);
    const h = Math.abs(Math.sin(k * 12.9898 + x.s * 78.233) * 43758.5453) % 1;
    return k === 0 ? 2 : h < 0.4 ? 3 : h < 0.65 ? 2 : h < 0.85 ? 4 : 1;
  }
  return 1;
}

const ST = (x: number, y: number, z: number) => STUDY.clone().add(V(x, y, z));
const FO = (x: number, y: number, z: number) => FOREST.clone().add(V(x, y, z));
const HOST_SIGN = ST(-0.5, 0, -2.0); // under the BUTTERFLY EFFECT sign
const HOST_WIF = ST(1.75, 0, -1.7); // under WHAT IF?
const HOST_SCALE = SCALE.clone().add(V(0.34, 0, -0.75)); // behind the table, between the pans: the sack and the bucket stay in view
const HOST_PIE = EASEL.clone().add(V(0.95, 0, 0.55));
/** the opening and closing wide: the loop lands on the first frame */
const OPEN_POS = V(0.4, 1.5, 8.6);
const OPEN_TGT = V(0, 1.35, -8);

/** A push between two framings: pos, aim and fov each eased, so the frame grows by a quarter or more (rule 33). */
function push(t: number, a: number, b: number, p0: THREE.Vector3, p1: THREE.Vector3, t0: THREE.Vector3, t1: THREE.Vector3, f0: number, f1: number, ease = easeInOutSine): Cam {
  const k = ease(remap(t, a, b));
  return { pos: p0.clone().lerp(p1, k), tgt: t0.clone().lerp(t1, k), fov: lerp(f0, f1, k) };
}
/** an impact punch on a word: a quick fov dip that springs back */
function punch(c: Cam, t: number, t0: number, amt = 4) {
  const u = t - t0;
  if (u < 0 || u > 0.5) return c;
  c.fov = (c.fov ?? 50) - amt * Math.sin(Math.PI * Math.min(1, u / 0.12)) * Math.exp(-u * 6);
  return c;
}

function shots(): Shot[] {
  const S: Shot[] = [
    {
      id: 'hook: the dead lake, dust devils, the host',
      a: W.open, b: W.feeding, look: DESERT, hand: 0.5,
      cam: (t) => punch(push(t, W.open, W.feeding + 0.4, OPEN_POS, V(0.25, 1.4, 6.2), OPEN_TGT, V(0, 1.3, -4), 50, 38), t, W.dead, 3),
      act: (t, f) => f.put('host', MARK, { face: t < W.dead + 0.1 ? 'neutral' : 'shock', arms: 'point', armsFrom: 'down', armsK: smoothstep(W.dead, W.dead + 0.4, t), turn: -0.3, talk: mouth(t), emanata: smoothstep(W.dead, W.dead + 0.3, t) * 0.6 }),
    },
    {
      id: 'hook b: the rainforest, dust falling like snow',
      a: W.feeding, b: W.this_, look: FOREST_L, hand: 0.6,
      cam: (t) => push(t, W.feeding, W.this_, FO(-0.2, 1.3, 9.0), FO(-0.9, 1.5, 6.0), FO(-0.6, 3.2, -4), FO(-1.2, 2.0, 0), 54, 42),
      act: (t, f) => f.put('ranger', RANGER, { face: 'laugh', arms: 'up', armsFrom: 'down', armsK: smoothstep(W.feeding + 0.3, W.feeding + 0.8, t), turn: 0.3, look: -0.3 }),
    },
    {
      id: 'the sign: Bodélé, Chad',
      a: W.this_, b: W.thousands, look: DESERT, hand: 0.6,
      cam: (t) => push(t, W.this_, W.thousands, V(3.3, 1.5, 6.6), V(2.1, 1.6, 4.6), V(0.9, 1.4, 0.5), SIGN.clone().add(V(-0.45, 1.35, 0.3)), 48, 38),
      act: (t, f) => f.put('host', V(0.75, 0, 1.9), { face: 'smug', arms: 'point', armsFrom: 'hips', armsK: smoothstep(W.this_, W.this_ + 0.4, t), turn: 0.45, look: 0.6, talk: mouth(t) }, true),
    },
    {
      id: 'flashback: the giant lake',
      a: W.thousands, b: W.now, look: FLASH, hand: 0.4,
      cam: (t) => push(t, W.thousands - 0.5, W.now, V(1.5, 6, 12), V(0.5, 11, 22), V(0, 0, -6), V(0, 0, -30), 46, 52),
    },
    {
      id: 'macro: fossil algae under the lens',
      a: W.now, b: W.two, look: DESERT, hand: 0.3, aperture: 2.5, shutterMax: 0.25,
      cam: (t) => punch(push(t, W.now, W.two, V(0.75, 0.62, 4.1), V(0.42, 0.42, 3.55), V(0.12, 0.05, 3.08), V(0.2, 0.1, 3.12), 40, 28), t, W.powder, 4),
    },
    {
      id: 'aerial: two ranges funnel the wind',
      a: W.two, b: W.on, look: AERIAL, hand: 0.3,
      cam: (t) => push(t, W.two, W.on + 0.5, V(0, 46, 34), V(0, 30, 12), V(0, 0, -55), V(0, 0, -30), 50, 44),
    },
    {
      id: 'dust day: the wall of dust, the tally',
      a: W.on, b: W.trade, look: DESERT, hand: 0.9,
      cam: (t) => punch(push(t, W.on, W.trade, V(-2.2, 1.5, 7.6), V(-1.3, 1.45, 5.4), V(0.2, 2.6, -10), V(-0.4, 1.3, 1.5), 52, 42), t, W.tons, 5),
      act: (t, f) => f.put('host', MARK, { face: t < W.launches ? 'worried' : 'shock', arms: t < W.launches ? 'down' : 'point', armsFrom: 'down', armsK: smoothstep(W.launches, W.launches + 0.4, t), turn: -0.5, look: -0.6, emanata: smoothstep(W.tons, W.tons + 0.3, t), shake: t > W.tons && t < W.tons + 0.4 ? 3 : 0 }, true),
    },
    {
      id: 'map: the band crosses the Atlantic',
      a: W.trade, b: W.now2, look: STUDYL, hand: 0.4,
      cam: (t) => push(t, W.trade, W.now2, DESK.clone().add(V(-0.2, 2.3, 1.7)), DESK.clone().add(V(-0.7, 1.25, 0.95)), DESK.clone().add(V(-0.3, 0, -0.15)), DESK.clone().add(V(-0.7, 0, -0.05)), 46, 40),
    },
    {
      id: 'butterfly effect: the sign, the butterfly',
      a: W.now2, b: W.most, look: STUDYL, hand: 0.6,
      cam: (t) => punch(push(t, W.now2, W.most, ST(-0.2, 1.7, 2.4), ST(-1.0, 2.3, 0.1), ST(-1.0, 2.2, -3.1), ST(-1.5, 2.55, -3.1), 50, 40), t, W.butterfly, 3),
      act: (t, f) => f.put('host', HOST_SIGN, { face: 'smug', arms: 'raise', armsFrom: 'down', armsK: smoothstep(W.now2 + 0.2, W.now2 + 0.6, t), turn: -0.4, look: -0.5, talk: mouth(t) }),
    },
    {
      id: 'soil: phosphorus washing out in the rain',
      a: W.most, b: W.satellites, look: FOREST_L, hand: 0.7,
      cam: (t) => push(t, W.most, W.satellites, SOIL.clone().add(V(0.6, 1.6, 5.6)), SOIL.clone().add(V(0.0, 1.2, 3.7)), SOIL.clone().add(V(-1.0, 1.0, 0)), SOIL.clone().add(V(-0.5, 0.75, 0.2)), 50, 40),
      act: (t, f) => f.put('ranger', SOIL.clone().add(V(-1.05, 0, 0.75)), { face: t < W.starved ? 'neutral' : 'worried', arms: 'point', armsFrom: 'down', armsK: smoothstep(W.most + 0.2, W.most + 0.6, t), turn: 0.5, look: 0.6, emanata: smoothstep(W.washing, W.washing + 0.4, t) * 0.7 }),
    },
    {
      id: 'satellite: scanning the dust over the map',
      a: W.satellites, b: W.carrying, look: STUDYL, hand: 0.5,
      cam: (t) => push(t, W.satellites, W.carrying, DESK.clone().add(V(-1.3, 0.45, 2.0)), DESK.clone().add(V(-0.6, 0.65, 1.45)), DESK.clone().add(V(-0.8, 0.6, -0.1)), DESK.clone().add(V(-0.2, 0.75, -0.1)), 50, 40),
    },
    {
      id: 'scale: the sack against the washed-out bucket',
      a: W.carrying, b: W.one, look: STUDYL, hand: 0.5,
      cam: (t) => punch(push(t, W.carrying, W.one, SCALE.clone().add(V(0.4, 1.65, 5.4)), SCALE.clone().add(V(0.0, 1.45, 4.0)), SCALE.clone().add(V(-0.1, 1.25, 0)), SCALE.clone().add(V(0, 1.25, 0)), 46, 40), t, W.carrying + 0.35, 4),
      act: (t, f) => f.put('host', HOST_SCALE, { face: t < W.roughly ? 'shock' : 'smirk', arms: t < W.roughly ? 'point' : 'shrug', armsFrom: 'point', armsK: smoothstep(W.roughly, W.roughly + 0.4, t), turn: 0.5, look: 0.5, talk: mouth(t) }),
    },
    {
      id: 'pie: half the dust from one spot',
      a: W.one, b: W.this2, look: STUDYL, hand: 0.5,
      cam: (t) => punch(push(t, W.one, W.this2, EASEL.clone().add(V(0.7, 1.6, 3.3)), EASEL.clone().add(V(0.15, 1.6, 2.3)), EASEL.clone().add(V(0.1, 1.55, 0)), EASEL.clone().add(V(0, 1.6, 0)), 46, 38), t, W.half, 4),
      act: (t, f) => f.put('host', HOST_PIE, { face: 'determined', arms: 'point', turn: -0.5, look: -0.6, talk: mouth(t) }, true),
    },
    {
      id: 'the spot: Bodélé glows on the map',
      a: W.this2, b: W.so, look: STUDYL, hand: 0.4, shutterMax: 0.3,
      cam: (t) => push(t, W.this2, W.so, BODELE.clone().add(V(0.35, 0.9, 0.8)), BODELE.clone().add(V(0.05, 0.3, 0.28)), BODELE.clone().add(V(0, 0, -0.05)), BODELE.clone().add(V(0.04, 0.02, 0)), 44, 32),
    },
    {
      id: 'what if: the sign',
      a: W.so, b: W.wet, look: STUDYL, hand: 0.8,
      cam: (t) => punch(push(t, W.so, W.wet, ST(1.5, 1.2, 1.6), ST(1.45, 1.35, 0.2), ST(1.4, 2.4, -3.1), ST(1.4, 2.6, -3.1), 50, 40), t, W.what, 4),
      act: (t, f) => f.put('host', HOST_WIF, { face: 'shock', arms: 'up', armsFrom: 'hips', armsK: smoothstep(W.what, W.what + 0.35, t), turn: 0.3, look: 0.4, emanata: 0.8, talk: mouth(t) }),
    },
    {
      id: 'Sahel: wet year, smaller jar',
      a: W.wet, b: W.refill, look: STUDYL, hand: 0.5,
      cam: (t) => punch(push(t, W.wet, W.refill, ST(0.7, 1.75, 2.7), ST(0.2, 1.5, 1.8), ST(-0.1, 1.3, -0.75), ST(-0.1, 1.3, -0.7), 46, 40), t, W.less, 3),
    },
    {
      id: 'what if: the lake comes back',
      a: W.refill, b: W.forests, look: FLASH, hand: 0.4,
      cam: (t) => push(t, W.refill, W.forests, V(0, 9, 18), V(0, 5, 9), V(0, 0, -14), V(0, 0.5, -6), 50, 42),
    },
    {
      id: 'what if: the forest fades',
      a: W.forests, b: W.desert, look: FOREST_L, hand: 0.4,
      grade: (t) => ({ sat: lerp(1.25, 0.55, smoothstep(W.forests, W.slowly + 0.6, t)), exposure: lerp(0.95, 0.88, smoothstep(W.forests, W.end, t)) }),
      cam: (t) => push(t, W.forests, W.desert, FO(2.2, 2.6, 9.5), FO(0.8, 1.7, 5.6), FO(0, 3.2, -6), FO(-0.8, 1.6, 0), 50, 40),
      act: (t, f) => f.put('ranger', RANGER, { face: 'worried', arms: 'shrug', armsFrom: 'down', armsK: smoothstep(W.slowly, W.slowly + 0.4, t), turn: 0.3, emanata: 0.6 }),
    },
    {
      id: 'loop: back to the dead lake',
      a: W.desert, b: W.end, look: DESERT, hand: 0.5,
      cam: (t) => push(t, W.desert, W.end, V(3.0, 5.5, 18), OPEN_POS, V(0, 0.5, -14), OPEN_TGT, 54, 50, easeOutCubic),
      act: (t, f) => f.put('host', MARK, { face: t < W.and_ ? 'smirk' : 'neutral', arms: 'hips', turn: -0.3, talk: mouth(t) }),
    },
  ];
  joinAt(S, 'the sign', W.thousands, 1.1, 1.5);
  joinAt(S, 'aerial', W.on, 1.2);
  joinAt(S, 'satellite', W.carrying, 1.0);
  joinAt(S, 'pie', W.this2, 1.0, 1.2); // crane over the host's head on the way to the map
  joinAt(S, 'what if: the sign', W.wet, 1.0);
  return S;
}

/** the dust: devils in the hook, a puff off the heap on "powder", the wall on "dust day", a haze in the loop */
function dustPuffs(): Puff[] {
  const r = rng(91);
  const P: Puff[] = [];
  const add = (birth: number, life: number, o: THREE.Vector3, dir: THREE.Vector3, dist: number, size: number, rise: number, wind: THREE.Vector3, shade = 0.8) =>
    P.push({ birth, life, origin: o, dir: dir.normalize(), dist, expand: 1.2, rise, buoy: 0, size, grow: 0.6, heat0: 0, cool: 1, spin: V(r(), r(), r()).multiplyScalar(0.4), shade, wind });
  // dust devils behind the host
  for (const [cx, cz] of [[3.5, -9], [-6, -16]])
    for (let i = 0; i < 26; i++) add(-1 + i * 0.12, 3.2, V(cx + (r() - 0.5) * 0.6, 0.2, cz + (r() - 0.5) * 0.6), V(Math.cos(i), 0.2, Math.sin(i)), 0.8, 0.5 + r() * 0.5, 1.3 + r(), V(0.3, 0, 0.2));
  // the heap's puff
  for (let i = 0; i < 14; i++) add(W.powder + r() * 0.25, 1.4, V(-0.05, 0.1, 3.05), V(r() - 0.5, 0.6, r() - 0.5), 0.25, 0.05 + r() * 0.05, 0.15, V(0.1, 0, 0.05), 0.95);
  // the wall of dust rolling down the funnel on "dust day"
  for (let i = 0; i < 160; i++) {
    const b = W.two + r() * (W.trade - W.two);
    add(b, 4.5, V((r() - 0.5) * 30, 0.5, -36 - r() * 20), V((r() - 0.5) * 0.4, 0.4, 1), 4 + r() * 4, 2 + r() * 2.2, 0.8 + r() * 0.8, V(0, 0, 4.5));
  }
  // a low haze across the flat in the loop
  for (let i = 0; i < 40; i++) add(W.desert - 1 + r() * 4, 6, V((r() - 0.5) * 24, 0.3, -6 - r() * 16), V(1, 0.2, 0.3), 2, 1 + r(), 0.3, V(0.8, 0, 0.3), 0.9);
  return P;
}

const LEAF = ['#2e7d32', '#3f9a3a', '#1f6a3a', '#5aa83a'];
/** Blend two looks (or grades) k of the way from a to b: numbers, number arrays, '#rrggbb' colours and Vector3s blend,
 *  plain objects (the sky) blend field by field, everything else (envKind, the shadow box) switches at halfway. */
function blendObj(a: object, b: object, k: number): object {
  const A = a as Record<string, unknown>;
  const B = b as Record<string, unknown>;
  const o: Record<string, unknown> = { ...(k < 0.5 ? A : B) };
  for (const key of Object.keys(B)) {
    const x = A[key];
    const y = B[key];
    if (typeof x === 'number' && typeof y === 'number') o[key] = lerp(x, y, k);
    else if (Array.isArray(x) && Array.isArray(y) && key !== 'shadow') o[key] = y.map((v: number, i: number) => lerp(x[i] as number, v, k));
    else if (typeof x === 'string' && typeof y === 'string' && /^#[0-9a-f]{6}$/i.test(x) && /^#[0-9a-f]{6}$/i.test(y)) o[key] = '#' + new THREE.Color(x).lerp(new THREE.Color(y), k).getHexString();
    else if (x instanceof THREE.Vector3 && y instanceof THREE.Vector3) o[key] = x.clone().lerp(y, k).normalize();
    else if (x && y && typeof x === 'object' && typeof y === 'object' && !Array.isArray(x) && !(x instanceof THREE.Vector3)) o[key] = blendObj(x, y, k);
  }
  return o;
}

// ---------------------------------------------------------------- the film
type Who = 'host' | 'ranger';

export class Film {
  core: Core;
  scene = new THREE.Scene();
  world: World;
  sky = new Sky();
  cast: Record<Who, Actor>;
  hemi = new THREE.HemisphereLight();
  key = new THREE.DirectionalLight('#ffffff', 1);
  fog = new THREE.FogExp2('#000000', 0.01);
  env: Record<EnvKind, THREE.Texture>;
  readonly shots: Shot[];
  private trim: Partial<Grade>;
  private placed = new Set<Who>();
  private redraw = true;
  private curT = 0;
  private probeCams = [new THREE.PerspectiveCamera(), new THREE.PerspectiveCamera()];

  static create(canvas: HTMLCanvasElement, o: { width: number; height: number; scale: number }, mode: Mode) {
    return new Film(canvas, o, mode);
  }

  private constructor(canvas: HTMLCanvasElement, o: { width: number; height: number; scale: number }, mode: Mode) {
    this.core = new Core(canvas, o);
    this.shots = shots();
    this.trim = TRIM.day;
    this.env = skyLight(this.core.renderer);
    const s = this.scene;
    s.fog = this.fog;
    s.add(this.hemi, this.key, this.key.target, this.sky.mesh);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(4096, 4096);
    this.key.shadow.bias = -0.0003;
    this.key.shadow.normalBias = 0.025;
    this.key.shadow.camera.near = 1;
    this.key.shadow.camera.far = 140;
    this.sky.mat.uniforms.uMoonDir.value.copy(MOON_DIR);
    this.world = buildWorld(s, dustPuffs());
    // YOURS: the cast. Design your own (engine.md, "The cast"): colours, hat, hair, height, extras and a seed
    this.cast = {
      // the host: a field geologist in khaki with a red dotted scarf and a striped cap (his mark: the scarf)
      host: new Actor({ body: '#c8a060', shirt: '#f3efe6', hat: 'cap', hatColor: '#2f6f73', hatStripes: '#f2d27a', hair: '#3a2418', scarf: '#d8402a', scarfDots: '#fff4d8', blush: true, height: 1.6, waistcoat: true, seed: 31 }),
      // the ranger in the forest: green jacket, beanie, mustache
      ranger: new Actor({ body: '#3f7a3a', shirt: '#f2e8c8', hat: 'beanie', hatColor: '#e8a030', hair: '#2a1a10', mustache: true, apron: '#6a4a2a', height: 1.55, belly: 0.4, seed: 57 }),
    };
    for (const a of Object.values(this.cast)) {
      s.add(a.mesh, a.blob);
      a.hide();
    }
    this.core.collect(s); // last: every mesh built so far gets its normal material for the ink pass
  }

  /** Place a character with its feet at p, facing the camera, in a Pose (engine/cast.ts: face, arms, turn, walk, talk). */
  put(who: Who, p: THREE.Vector3, pose: Pose, flip = false) {
    const a = this.cast[who];
    a.place(p.x, p.y, p.z, this.core.camera, flip);
    if (this.redraw) a.draw(this.alive(who, pose)); // drawn once a frame, not per motion-blur subframe
    this.placed.add(who);
  }

  /** Nobody is ever still: a slow sway, breathing and a blink every 3.2 s, each actor on his own phase. */
  private alive(who: Who, pose: Pose): Pose {
    const T = this.curT;
    const ph = 1.7 * (Object.keys(this.cast).indexOf(who) + 1);
    const closed = pose.face === 'laugh' || pose.face === 'sleepy' || pose.face === 'blow';
    return {
      ...pose,
      tilt: (pose.tilt ?? 0) + 0.05 * Math.sin(T * 1.6 + ph) + 0.02 * Math.sin(T * 3.3 + 2 * ph),
      lean: (pose.lean ?? 0) + 0.02 * Math.sin(T * 1.05 + 3 * ph),
      bob: (pose.bob ?? 0) + 2.5 * Math.sin(T * 2.3 + ph),
      blink: pose.blink || (!closed && (T + ph * 0.61) % 3.2 < 0.09),
    };
  }

  /** The shots on screen at t and their weights (two during a dissolve). */
  private shotsAt(t: number): [Shot, number][] {
    const out: [Shot, number][] = [];
    const S = this.shots;
    for (let i = 0; i < S.length; i++) {
      const s = S[i];
      const inD = s.dissolve ? D / 2 : 0;
      const outD = S[i + 1]?.dissolve ? D / 2 : 0;
      if (t < s.a - inD || t >= s.b + outD) continue;
      let w = 1;
      if (inD > 0 && t < s.a + inD) w = remap(t, s.a - inD, s.a + inD);
      if (outD > 0 && t > s.b - outD) w = Math.min(w, 1 - remap(t, s.b - outD, s.b + outD));
      if (w > 0.001) out.push([s, w]);
    }
    if (!out.length) out.push([S[S.length - 1], 1]);
    return out;
  }

  private setLook(look: Look, cam: Cam) {
    const s = this.scene;
    this.hemi.color.set(look.hemiSky);
    this.hemi.groundColor.set(look.hemiGround);
    this.hemi.intensity = look.hemi;
    s.environment = this.env[look.envKind];
    s.environmentIntensity = look.env;
    this.key.color.set(look.keyColor);
    this.key.intensity = look.key;
    const [cx, cz, half] = look.shadow;
    this.key.target.position.set(cx, 0, cz);
    this.key.position.set(cx, 0, cz).addScaledVector(look.keyDir, 60);
    const sc = this.key.shadow.camera;
    if (sc.right !== half) {
      sc.left = sc.bottom = -half;
      sc.right = sc.top = half;
      sc.updateProjectionMatrix();
    }
    this.fog.color.set(look.fog);
    this.fog.density = look.fogDensity;
    const u = this.sky.mat.uniforms;
    const k = look.sky;
    u.uTop.value.set(k.top);
    u.uHorizon.value.set(k.horizon);
    u.uBottom.value.set(k.bottom);
    u.uCloudCol.value.set(k.cloudCol);
    [u.uClouds.value, u.uStars.value, u.uMoon.value, u.uBands.value, u.uRanges.value] = [k.clouds, k.stars, k.moon, k.bands, 0];
    this.sky.mesh.position.copy(cam.pos); // the dome follows the camera: it's at infinity
    // the set's practicals (YOURS: whatever your set lights up)
    const w = this.world;
    w.lampLight.intensity = 6 * look.lamp;
    w.lampGlass.emissiveIntensity = 1.1 * look.lamp;
    const pu = w.dust.mat.uniforms;
    (pu.uSun.value as THREE.Vector3).copy(look.keyDir);
    (pu.uSunCol.value as THREE.Color).set(look.keyColor).multiplyScalar(0.9);
    (pu.uAmb.value as THREE.Color).set(look.hemiSky).multiplyScalar(0.55);
    for (const a of Object.values(this.cast)) {
      (a.colorMat.uniforms.uTint.value as THREE.Color).setRGB(...look.tint);
      (a.colorMat.uniforms.uRim.value as THREE.Color).setRGB(0, 0, 0); // a warm rim from a fire (mill's blast): off
    }
  }


  /** Everything in the sets that moves with the story, from the film's clock (not the shot's), so joins agree. */
  private update(t: number) {
    const w = this.world;
    // the lake: up in the flashback and the what-if, gone otherwise
    let ly = -1;
    if (t >= W.thousands - 0.6 && t < W.now) ly = lerp(-0.5, 0.3, easeInOutSine(remap(t, W.thousands, W.giant + 0.4)));
    if (t >= W.refill - 0.2 && t < W.forests + 0.5) ly = lerp(-0.5, 0.32, easeInOutSine(remap(t, W.refill, W.forests)));
    w.lake.position.y = ly;
    w.lake.visible = ly > -0.9;
    w.dust.update(t);
    // wind arrows down the funnel, only over the aerial
    const ka = remap(t, W.two, W.on + 0.4);
    w.arrows.forEach((a, i) => {
      a.visible = t > W.two - 0.2 && t < W.on + 0.7;
      a.position.z = lerp(-95, -42, easeInOutSine(ka)) + i * 3;
      a.position.x = (i - 1) * lerp(9, 3.2, easeInOutSine(ka));
      a.scale.set(lerp(0.8, 1.6, ka), 1, lerp(0.9, 1.4, ka));
    });
    // the tally board
    const n = Math.round(700000 * easeOutCubic(remap(t, W.launches + 0.2, W.tons + 0.1)) / 1000) * 1000;
    w.counter.mesh.visible = t > W.on - 0.6 && t < W.trade + 0.3;
    w.counter.set(t < W.on ? '0' : n.toLocaleString('en-US'));
    w.lens.visible = t >= W.now - 0.5 && t < W.two + 0.5;
    // forest dust specks, falling slow and drifting; thinned once the lake is back
    const fd = w.forestDust;
    const thin = t > W.forests ? 1 - smoothstep(W.forests, W.slowly + 0.5, t) : 1;
    for (let i = 0; i < 500; i++) {
      const h1 = Math.sin(i * 12.9898) * 43758.5453;
      const r1 = h1 - Math.floor(h1);
      const h2 = Math.sin(i * 78.233) * 12345.678;
      const r2 = h2 - Math.floor(h2);
      const h3 = Math.sin(i * 39.425) * 24634.6345;
      const r3 = h3 - Math.floor(h3);
      const y = 7 - ((t * (0.35 + r3 * 0.3) + r1 * 7) % 7);
      this.m4.makeTranslation(FOREST.x + (r1 - 0.5) * 9 + Math.sin(t * 0.7 + i) * 0.3, y, FOREST.z + 5 - r2 * 12);
      const vis = i / 500 < thin ? 1 : 0;
      this.m4.scale(V(vis, vis, vis));
      fd.setMatrixAt(i, this.m4);
    }
    fd.instanceMatrix.needsUpdate = true;
    // rain over the soil block from "rain"
    const ru = w.rain.mat.uniforms;
    ru.uTime.value = t;
    (ru.uCenter.value as THREE.Vector3).copy(SOIL).add(V(0, 0, 0.5));
    ru.uAmount.value = t > W.rain - 0.3 && t < W.satellites ? 0.3 : 0;
    // phosphorus specks: wash down the face of the block and away to the river
    for (let i = 0; i < 60; i++) {
      const h1 = Math.sin(i * 91.7) * 4375.5;
      const r1 = h1 - Math.floor(h1);
      const h2 = Math.sin(i * 17.3) * 9123.1;
      const r2 = h2 - Math.floor(h2);
      const x0 = SOIL.x - 0.7 + r1 * 1.4;
      const y0 = 0.75 + r2 * 0.42;
      const k = remap(t, W.rain + r2 * 0.6, W.satellites - 0.2 + r1 * 0.3);
      const down = easeInOutSine(Math.min(1, k * 1.6));
      const away = Math.max(0, k * 1.6 - 1) / 0.6;
      const pos = V(x0 - away * (1.5 + r1), lerp(y0, 0.06, down), SOIL.z + 0.47 - away * 1.2);
      const s = t > W.most - 0.5 && t < W.satellites ? 1 - smoothstep(0.7, 1, away) : 0;
      this.m4.makeTranslation(pos.x, pos.y, pos.z);
      this.m4.scale(V(s, s, s));
      w.pDots.setMatrixAt(i, this.m4);
    }
    w.pDots.instanceMatrix.needsUpdate = true;
    // the dust band grows across the map with "carry ... Atlantic", then stays
    const kb = smoothstep(W.carry - 0.2, W.atlantic + 0.6, t);
    w.band.geometry.setDrawRange(0, Math.floor((w.bandCount * kb) / 6) * 6);
    // the satellite sweeps west to east over the band
    w.sat.visible = t > W.satellites - 0.6 && t < W.carrying + 1.2;
    w.sat.position.copy(DESK).add(V(lerp(-1.05, -0.2, smoothstep(W.satellites, W.carrying, t)), 1.0 + 0.02 * Math.sin(t * 2), -0.15));
    (w.satCone.material as THREE.MeshBasicMaterial).opacity = 0.18 + 0.12 * Math.sin(t * 9);
    // the scale: the sack drops in on "carrying", tips it; the bucket fills on "roughly", it levels out
    const drop = easeOutBack(remap(t, W.carrying + 0.1, W.carrying + 0.5));
    w.sack.visible = t > W.carrying;
    w.sack.position.y = lerp(0.9, -0.5, drop);
    const fill = smoothstep(W.roughly, W.washes + 0.4, t);
    w.bucketWater.scale.y = Math.max(0.02, fill);
    w.bucketWater.position.y = -0.48 + 0.11 * fill;
    let tilt = 0.32 * drop * (1 - fill);
    const u = t - (W.washes + 0.4);
    if (u > 0) tilt += 0.06 * Math.sin(u * 9) * Math.exp(-u * 2.5); // it settles, swinging
    w.beam.rotation.z = tilt;
    w.panL.rotation.z = -tilt;
    w.panR.rotation.z = -tilt;
    // the pie fills to half on "half"
    setPie(w, 0.5 * easeOutBack(remap(t, W.one + 0.6, W.half + 0.35)));
    // the spot glows and pulses from "this one spot"
    const g = smoothstep(W.this2, W.this2 + 0.4, t);
    (w.spotGlow.material as THREE.MeshBasicMaterial).opacity = g * (0.6 + 0.4 * Math.sin(t * 8));
    w.spotGlow.scale.setScalar(1 + 0.25 * Math.sin(t * 8));
    w.spotTag.mesh.visible = t > W.just - 0.1;
    w.spotTag.mesh.scale.setScalar(easeOutBack(remap(t, W.just - 0.1, W.just + 0.25)) + 1e-3);
    // the calendar: wet year, then the next year's smaller jar
    w.calendar.set(t < W.next ? 'WET\nYEAR' : 'NEXT\nYEAR');
    w.jar.scale.y = lerp(1, 0.35, easeInOutSine(remap(t, W.less, W.less + 0.7)));
    // the butterfly flaps and bobs
    const fl = Math.sin(t * 22) * 0.9;
    w.wings[0].rotation.y = fl;
    w.wings[1].rotation.y = -fl;
    w.butterfly.position.copy(STUDY).add(V(-0.3 + 0.15 * Math.sin(t * 1.3), 2.95 + 0.08 * Math.sin(t * 3.1), -2.85));
    // the forest's leaves fade in the what-if
    const dry = t > W.forests ? smoothstep(W.forests, W.slowly + 0.8, t) : 0;
    w.leaves.forEach((m, i) => m.color.set(LEAF[i]).lerp(this.c1.set('#8a8a60'), dry * 0.75));
  }
  private m4 = new THREE.Matrix4();
  private c1 = new THREE.Color();

  /** Point a camera along a Cam (the film's camera, or a probe for the shutter). */
  private aim(q: THREE.PerspectiveCamera, c: Cam) {
    q.fov = c.fov ?? 50;
    q.updateProjectionMatrix();
    q.position.copy(c.pos);
    q.up.set(0, 1, 0);
    q.lookAt(c.tgt);
    if (c.roll) q.rotateZ(c.roll);
    q.updateMatrixWorld();
  }

  /** How far the picture moves over the shutter, in output pixels: the most-moving of 27 probe points 2.5, 5 and 15 m
   *  out along the frame's rays (mill round 64). Drives the adaptive shutter and the number of subframes. */
  private shutterPx(shot: Shot, t0: number, t1: number) {
    const { W: w, H } = this.core;
    const [a, b] = this.probeCams;
    for (const [q, tt] of [[a, t0], [b, t1]] as [THREE.PerspectiveCamera, number][]) {
      q.aspect = w / H;
      this.aim(q, handheld(shot.cam(tt), tt, shot.hand ?? 1));
    }
    let px = 0;
    for (const nx of [-0.8, 0, 0.8])
      for (const ny of [-0.8, 0, 0.8])
        for (const d of [2.5, 5, 15]) {
          const v = V(nx, ny, 0.5).unproject(a).sub(a.position).normalize().multiplyScalar(d).add(a.position);
          const p0 = v.clone().project(a);
          const p1 = v.clone().project(b);
          if (Math.abs(p1.z) <= 1) px = Math.max(px, Math.hypot(((p1.x - p0.x) * w) / 2, ((p1.y - p0.y) * H) / 2));
        }
    return px;
  }

  private renderShot(shot: Shot, t: number, weight: number) {
    // a thumbnail can set its own fixed camera (Film.tsx's `thumbCam` prop); unset for the film
    const tc = (globalThis as { __thumbCam?: { pos: number[]; tgt: number[]; fov: number } | null }).__thumbCam;
    // a joined shot: the part on screen for the action, lens and handheld; inside the move, the two looks blended
    const bl = this.blendAt(shot, t);
    const p: Shot = { ...(shot.part ? shot.part(t) : shot), look: bl.look, aperture: bl.aperture };
    const cam = tc ? { pos: V(tc.pos[0], tc.pos[1], tc.pos[2]), tgt: V(tc.tgt[0], tc.tgt[1], tc.tgt[2]), fov: tc.fov } : handheld(shot.cam(t), t, p.hand ?? 1);
    this.aim(this.core.camera, cam); // before act: put() turns the cast to face this camera
    this.placed.clear();
    this.curT = t;
    this.update(t);
    p.act?.(t, this);
    for (const k of Object.keys(this.cast) as Who[]) if (!this.placed.has(k)) this.cast[k].hide();
    this.sky.mat.uniforms.uTime.value = t; // the clouds drift
    this.setLook(p.look, cam);
    this.scene.updateMatrixWorld();
    this.core.view(this.scene, weight, {
      clear: new THREE.Color(p.look.clear),
      ink: p.look.ink,
      inkFar: 60,
      bloom: p.look.bloom,
      bloomThreshold: p.look.bloomThreshold,
      focus: p.focus ? p.focus(t) : cam.pos.distanceTo(cam.tgt),
      aperture: p.aperture ?? 0,
    });
  }

  /** The look at t: a plain shot's own; inside a join's move, the two parts' looks blended (numbers, colours,
   *  directions and the sky), so the light never switches in one frame (the detector counts that as a cut). */
  private blendAt(s0: Shot, t: number): { look: Look; aperture: number } {
    const m = s0.mix ? s0.mix(t) : null;
    if (!m) {
      const x = s0.part ? s0.part(t) : s0;
      return { look: x.look, aperture: x.aperture ?? 0 };
    }
    const a = this.blendAt(m.A, t);
    const b = this.blendAt(m.B, t);
    return { look: blendObj(a.look, b.look, m.k) as Look, aperture: lerp(a.aperture, b.aperture, m.k) };
  }

  /** Draw the frame at t seconds. quality 0: one subframe (stills, previews); 1: each shot's motion blur. */
  frame(t: number, fps: number, quality: number) {
    const shots = this.shotsAt(t);
    // a dissolve's two shots go into two accumulators, are graded on their own and mixed on screen (mill round 79)
    const two = shots.length === 2;
    this.core.begin();
    shots.forEach(([shot, w], li) => {
      this.core.setLayer(two ? li : 0);
      let n = quality > 0 ? shot.blur ?? 2 : 1;
      // the adaptive shutter (mill rounds 91 and 109): 0.15 of a frame on slow moves rising to 0.3 on fast ones (25 to
      // 70 px a frame), so drifts stay crisp and whips streak; enough subframes to sit at most 5 px apart (up to 24)
      const fast = shot.shutter === undefined && quality > 0 ? smoothstep(25, 70, this.shutterPx(shot, t - 0.5 / fps, t + 0.5 / fps)) : 0;
      const shutter = Math.min(shot.shutterMax ?? 1, shot.shutter ?? lerp(0.15, 0.3, fast)) / fps;
      if (n > 1) n = Math.max(n, Math.min(24, Math.ceil(this.shutterPx(shot, t - shutter / 2, t + shutter / 2) / 5)));
      for (let s = 0; s < n; s++) {
        this.redraw = s === 0;
        this.renderShot(shot, n > 1 ? t + ((s + 0.5) / n - 0.5) * shutter : t, (two ? 1 : w) / n);
      }
    });
    this.core.setLayer(0);
    const gradeOf = (s0: Shot): Grade => {
      const m = s0.mix ? s0.mix(t) : null;
      if (m) return blendObj(gradeOf(m.A), gradeOf(m.B), m.k) as Grade; // inside a join's move the grade travels too
      const s = s0.part ? s0.part(t) : s0;
      const g: Grade = { ...DEFAULT_GRADE, ...s.look.grade, ...(s.grade ? s.grade(t) : {}) };
      for (const k of ['exposure', 'gamma', 'lift', 'contrast', 'sat'] as const) g[k] = (g[k] ?? 1) * (this.trim[k] ?? 1);
      return g;
    };
    if (two) {
      const [[s0, w0], [s1, w1]] = shots;
      this.core.finish(gradeOf(s0), gradeOf(s1), w1 / Math.max(1e-6, w0 + w1));
    } else this.core.finish(gradeOf(shots[0][0]));
  }

  dispose() {
    this.core.dispose();
  }
}
