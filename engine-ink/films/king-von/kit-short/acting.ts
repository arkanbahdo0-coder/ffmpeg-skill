// King Von short · THE ACTING: the pose of each character as a PURE function of the frame. Everything in D, in the characters' group space
// (the group stands on the sidewalk: y = 0 is the sidewalk top, CURB_H above the street).
import { local, DIM, type Pose3, type V3, type Face } from "../../kit/character/skeleton";
import { blinkAt, ramp, mix, mix3, faceChange } from "../../kit/character/motion";
import { VON, OTHER, OTHER_FACE, MAN, MAN_HURT, JUDGE, VENDOR } from "./cast";
import { VON_AT, OTHER_AT, MAN_AT, JUDGE_AT, COURT, CURB_H, EV, m2D, D_SCALE, STAND } from "./layout";

export const HAND_R = DIM.hand * D_SCALE;
const D2 = (p: [number, number]): [number, number] => [m2D(p[0]), m2D(p[1])];
const towards = (p: [number, number], q: [number, number]) => Math.atan2(q[0] - p[0], q[1] - p[1]);
const dl = (turn: number, right: number, up: number, front: number): V3 => local([0, 0, 0], turn, right, up, front);

type Stance = { at: [number, number]; turn: number; y?: number; hipsY?: number; weight?: 1 | -1; open?: number; lean?: [number, number]; head?: Pose3["head"];
  handR: V3; handL: V3; handRAt?: V3; handLAt?: V3; elbowR?: V3; elbowL?: V3; face: Face };
const FREE_TOE = 0.45, FREE_TOE_LIFT = DIM.foot * Math.sin(FREE_TOE);
/** a resting stance (weight on one leg); y = floor height in D, hipsY = hip height above it (1.21 standing, lower = knees bent) */
function stance(o: Stance): Pose3 {
  const g = o.turn, w = o.weight ?? 1, y = o.y ?? 0, c = local([o.at[0], y + (o.hipsY ?? 1.21), o.at[1]], g, 0.1 * w, 0, 0), floor: V3 = [o.at[0], y + 0.034, o.at[1]];
  const support = { p: local(floor, g, 0.3 * w, 0, 0), heading: g - 0.6 * w }, free = { p: local(floor, g, -(0.36 + (o.open ?? 0)) * w, FREE_TOE_LIFT, 0.22), heading: g + 0.55 * w, toe: FREE_TOE };
  const kneeA = dl(g, 0.9 * w, 0, 0.45), kneeB = dl(g, -0.25 * w, 0, 1);
  return { hips: c, turn: g, lean: o.lean, head: o.head, footR: w > 0 ? support : free, footL: w > 0 ? free : support, kneePoleR: w > 0 ? kneeA : kneeB, kneePoleL: w > 0 ? kneeB : kneeA,
    handR: o.handRAt ?? local(c, g, ...o.handR), handL: o.handLAt ?? local(c, g, ...o.handL), elbowPoleR: o.elbowR, elbowPoleL: o.elbowL, face: o.face };
}

/** loop: the last shot (from 1075) leads back into frame 0, so poses there are read at a time just before 0 */
const loopT = (f: number) => (f >= 1075 ? f - 1230 : f);

// ---------- King Von ----------
/** stressed words in loop time (frames) where his head tilts, and his faces from those frames on */
const VON_BEATS = [-139, -93, -40, 42, 50, 117, 589, 727, 747];   // 1091 "robbery?", 1137 "decide", 1190 "prosecutors" in loop time
const VON_FACES: [number, Partial<Face>][] = [[-155, {}], [-139, { lid: 0.4, mouth: "line", brows: { ang: -0.3, height: 0.07 } }], [-93, {}], [-4, { lid: 0.35, brows: { ang: -0.22, height: 0.04 } }], [48, { lid: 0.6, mouth: "smile", brows: { ang: -0.25, height: 0.06 } }],
  [112, { lid: 0.45, mouth: "smirk", brows: { ang: -0.05, height: 0 } }], [585, { lid: 0.5, brows: { ang: -0.3, height: 0.05 } }],
  [725, { lid: 0.7, mouth: "line", brows: { ang: 0.18, height: -0.01 } }], [745, { lid: 0.55, mouth: "line", brows: { ang: 0.1, height: 0 } }]];
const VAT = D2(VON_AT), VTURN = towards(VAT, D2([0.3, 3.0])) - 0.2;
export const VON_HAND_UP: V3 = [0.42, 0.95, 0.42];
/** how far the cash is raised (0-1): up on the hook, down again before he stands alone (710) and in the loop */
export const vonLift = (f: number) => { const t = loopT(f); return t < 0 ? 0 : ramp(t, EV.cashLift[0], EV.cashLift[1]) * (1 - ramp(t, 696, 712)); };
export function vonPose(f: number): Pose3 {
  const t = loopT(f), lift = vonLift(f), sway = Math.sin(f * 0.11);
  // head: looks at the other rapper, snaps to camera with the cash, glances after the car (138-178); alone at 710 he looks into the lens
  const toOther = t < 0 ? 0.75 * ramp(t, -60, -20) : 0.75 * (1 - ramp(t, EV.cashLift[0], EV.cashLift[0] + 10));
  const glance = -0.55 * Math.sin(Math.PI * ramp(t, 138, 178));
  const handR = mix3([0.5, 0.35, 0.12], VON_HAND_UP, lift);
  // a new face on the stressed words (changes in 1 f), head tilt 3-6 deg on them
  const ex = [...VON_FACES].reverse().find(([p]) => t >= p);
  const face: Face = { ...VON.face, ...(ex ? ex[1] : {}), blink: blinkAt(f, [52, 128, 190, 250, 600, 735, 1120, 1190]) };
  const nod = VON_BEATS.reduce((a, p) => a + Math.sin(Math.PI * ramp(t, p - 2, p + 10)), 0);
  return stance({ at: VAT, turn: VTURN, weight: 1, open: 0.12, lean: [0.02 * sway, -0.03 + 0.03 * nod],
    head: { turn: VTURN + 0.2 + toOther + glance, tilt: -0.06 + 0.02 * sway + 0.09 * nod, dy: 0 },
    handR, handL: [-0.5, 0.3, 0.1], elbowR: dl(VTURN, 1, -0.4, -0.2), elbowL: dl(VTURN, -1, -0.2, -0.3), face });
}

// ---------- the second rapper: back to the camera until he turns round at 17 s (Lil Durk) ----------
const OAT = D2(OTHER_AT), OAWAY = Math.PI + 0.35, OCAM = towards(OAT, D2([0.75, 2.0]));
/** 0 = back to camera, 1 = facing it */
export const otherTurned = (f: number) => (f >= 1075 ? 0 : ramp(f, EV.durkTurns[0], EV.durkTurns[1]));
export function otherPose(f: number): Pose3 {
  const k = otherTurned(f), shift = ramp(f, 90, 106);
  // turn the short way round: from OAWAY down to OCAM + 2π if that is closer
  const to = OCAM + 2 * Math.PI * Math.round((OAWAY - OCAM) / (2 * Math.PI)), turn = mix(OAWAY, to, k);
  const face = k > 0.5 ? { ...faceChange(OTHER.face, OTHER_FACE, ramp(f, EV.durkTurns[1] - 4, EV.durkTurns[1] + 6)), blink: blinkAt(f, [640, 690]) } : OTHER.face;
  return stance({ at: OAT, turn, weight: 1, open: 0.08, lean: [0, 0.03 * shift * (1 - k)],
    head: { turn: turn - 0.1 + 0.2 * shift * (1 - k) + 0.12 * k, tilt: 0.04, dy: 0 },
    handR: [0.45, 0.35, 0.2], handL: [-0.45, 0.6 - 0.25 * k, 0.45 - 0.3 * k], elbowR: dl(turn, 1, -0.3, -0.3), elbowL: dl(turn, -1, -0.3, -0.3), face });
}

// ---------- the man: stands by the car; at EV.shot he flinches, grabs his leg and sinks onto one knee-bend ----------
const MAT = D2(MAN_AT), MTURN = towards(MAT, D2([-4.2, 2.0])) - 0.2;
export function manPose(f: number): Pose3 {
  const hit = ramp(f, EV.shot, EV.shot + 5), sink = ramp(f, EV.shot + 3, EV.shot + 16), jolt = Math.sin(Math.PI * ramp(f, EV.shot, EV.shot + 8));
  const face = { ...faceChange(MAN.face, MAN_HURT, ramp(f, EV.shot + 1, EV.shot + 6)), blink: blinkAt(f, [290]) };
  return stance({ at: MAT, turn: MTURN, weight: -1, open: 0.1, hipsY: 1.21 - 0.32 * sink, lean: [0.12 * sink + 0.06 * jolt, 0.1 * sink],
    head: { turn: MTURN + 0.15 - 0.3 * hit, tilt: 0.1 * sink - 0.08 * jolt, dy: 0 },
    handR: mix3([0.5, 0.3, 0.1], [0.28, -0.25, 0.35], hit), handL: mix3([-0.5, 0.3, 0.1], [0.05, -0.15, 0.42], hit),
    elbowR: dl(MTURN, 1, 0, -0.3), elbowL: dl(MTURN, -1, 0, -0.3), face });
}

// ---------- the judge: behind the bench on the platform; raises the gavel and strikes on "cause" ----------
const JAT = D2(JUDGE_AT), JTURN = towards(JAT, D2([70, 2])), JY = m2D(COURT.platform + 0.3 - CURB_H);   // he stands on a step behind the bench (+0.3 m)
/** gavel arm: 0 rest, 1 raised; strike = fast drop at EV.gavel */
export const gavelUp = (f: number) => ramp(f, EV.gavel - 14, EV.gavel - 6) * (1 - ramp(f, EV.gavel - 1, EV.gavel + 1));
export function judgePose(f: number): Pose3 {
  const up = gavelUp(f), after = ramp(f, EV.gavel, EV.gavel + 20);
  const face: Face = { ...JUDGE.face, blink: blinkAt(f, [415, 470]), brows: { ang: -0.18 - 0.08 * up, height: 0.02 } };
  return stance({ at: JAT, turn: JTURN, y: JY, weight: 1, open: 0.05, lean: [0, 0.05 + 0.04 * up - 0.03 * after],
    head: { turn: JTURN + 0.05, tilt: -0.04 + 0.06 * up, dy: 0 },
    handR: mix3([0.42, 0.62, 0.55], [0.45, 1.5, 0.35], up), handL: [-0.42, 0.62, 0.55], elbowR: dl(JTURN, 1, -0.3, -0.2), elbowL: dl(JTURN, -1, -0.3, -0.2), face });
}

// ---------- the vendor: turns hotdogs on the roller grill, looks up now and then, flinches at the shot ----------
const NAT = D2([0.05, STAND.front - 0.75]), NTURN = towards(NAT, D2([-0.6, 3.0]));
export function vendorPose(f: number): Pose3 {
  const work = Math.floor(f / 14) % 4, up = work === 3 ? 1 : 0, flinch = ramp(f, EV.shot, EV.shot + 3) * (1 - ramp(f, EV.shot + 30, EV.shot + 45));
  const reach = work === 1 ? 1 : work === 2 ? 0.5 : 0;
  const face: Face = { ...VENDOR.face, ...(flinch > 0.5 ? { eyes: "O", mouth: "o", mouthOpen: 0.7, brows: { ang: 0.3, height: 0.07 } } : up ? { mouth: "smile" } : {}), blink: blinkAt(f, [40, 180, 620, 1140]) };
  return stance({ at: NAT, turn: NTURN, y: m2D(0.3), weight: -1, lean: [0, 0.1 * (1 - up) * (1 - flinch) - 0.06 * flinch],
    head: { turn: NTURN + 0.4 * (1 - up) * (1 - flinch), tilt: 0.15 * (1 - up) * (1 - flinch), dy: 0 },
    handR: mix3(mix3([0.45, 0.75, 0.45], [0.2, 0.8, 0.6], reach), [0.5, 1.45, 0.2], flinch), handL: mix3([-0.45, 0.7, 0.4], [-0.5, 1.45, 0.2], flinch),
    elbowR: dl(NTURN, 1, -0.3, -0.2), elbowL: dl(NTURN, -1, -0.3, -0.2), face });
}

// ---------- who is on screen when ----------
const inR = (f: number, a: number, b: number) => f >= a && f < b;
export const POSES = [
  { id: "von", pose: vonPose, style: VON.style, on: (f: number) => (inR(f, 0, 267) || inR(f, 560, 650) || inR(f, 710, 766) || f >= 1075) },
  { id: "other", pose: otherPose, style: OTHER.style, on: (f: number) => (inR(f, 0, 267) || inR(f, 560, 710) || f >= 1075) },
  { id: "man", pose: manPose, style: MAN.style, on: (f: number) => inR(f, 267, 399) },
  { id: "vendor", pose: vendorPose, style: VENDOR.style, on: (f: number) => (inR(f, 0, 200) || inR(f, 267, 399) || inR(f, 560, 650) || inR(f, 710, 766) || f >= 1075) },
  { id: "judge", pose: judgePose, style: JUDGE.style, on: (f: number) => inR(f, 399, 560) },
];
