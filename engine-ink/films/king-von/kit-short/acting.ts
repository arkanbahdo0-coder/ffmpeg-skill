// King Von short · THE ACTING: the pose of each character as a PURE function of the frame. Everything in D, in the characters' group space.
import { local, DIM, type Pose3, type V3, type Face } from "../../kit/character/skeleton";
import { blinkAt, ramp, mix, mix3 } from "../../kit/character/motion";
import { VON, OTHER } from "./cast";
import { VON_AT, OTHER_AT, standCam, m2D, D_SCALE } from "./layout";

export const HAND_R = DIM.hand * D_SCALE;
const D2 = (p: [number, number]): [number, number] => [m2D(p[0]), m2D(p[1])];
const CAM_MID = standCam(105).pos.map(m2D) as V3;
const towards = (p: [number, number], q: [number, number]) => Math.atan2(q[0] - p[0], q[1] - p[1]);
const dl = (turn: number, right: number, up: number, front: number): V3 => local([0, 0, 0], turn, right, up, front);

type Stance = { at: [number, number]; turn: number; weight?: 1 | -1; open?: number; lean?: [number, number]; head?: Pose3["head"]; handR: V3; handL: V3; elbowR?: V3; elbowL?: V3; face: Face };
const FREE_TOE = 0.45, FREE_TOE_LIFT = DIM.foot * Math.sin(FREE_TOE);
function stance(o: Stance): Pose3 {
  const g = o.turn, w = o.weight ?? 1, c = local([o.at[0], 1.21, o.at[1]], g, 0.1 * w, 0, 0), floor: V3 = [o.at[0], 0.034, o.at[1]];
  const support = { p: local(floor, g, 0.3 * w, 0, 0), heading: g - 0.6 * w }, free = { p: local(floor, g, -(0.36 + (o.open ?? 0)) * w, FREE_TOE_LIFT, 0.22), heading: g + 0.55 * w, toe: FREE_TOE };
  const kneeA = dl(g, 0.9 * w, 0, 0.45), kneeB = dl(g, -0.25 * w, 0, 1);
  return { hips: c, turn: g, lean: o.lean, head: o.head, footR: w > 0 ? support : free, footL: w > 0 ? free : support, kneePoleR: w > 0 ? kneeA : kneeB, kneePoleL: w > 0 ? kneeB : kneeA,
    handR: local(c, g, ...o.handR), handL: local(c, g, ...o.handL), elbowPoleR: o.elbowR, elbowPoleL: o.elbowL, face: o.face };
}

// ---------- King Von: faces the camera, lifts a bundle of cash to his chest, a small cocky sway ----------
const VAT = D2(VON_AT), VTURN = towards(VAT, [CAM_MID[0], CAM_MID[2]]) - 0.2;
/** hand pose relative to the hips (right, up, front) — the bundle sits in the right hand */
export const VON_HAND_UP: V3 = [0.42, 0.95, 0.42];
export function vonPose(f: number): Pose3 {
  /** head: looks at the other rapper, snaps to camera as the cash comes up (20-28), glances left after the car (138-178): the dreads swing */
  const lift = ramp(f, 20, 30), sway = Math.sin(f * 0.11);
  const handR = mix3([0.5, 0.35, 0.12], VON_HAND_UP, lift);
  const face: Face = { ...VON.face, blink: blinkAt(f, [52, 128, 190]) };
  return stance({ at: VAT, turn: VTURN, weight: 1, open: 0.12, lean: [0.02 * sway, -0.03],
    head: { turn: VTURN + 0.2 + mix(0.75, 0, lift) - 0.55 * Math.sin(Math.PI * ramp(f, 138, 178)), tilt: -0.06 + 0.02 * sway, dy: 0 },
    handR, handL: [-0.5, 0.3, 0.1], elbowR: dl(VTURN, 1, -0.4, -0.2), elbowL: dl(VTURN, -1, -0.2, -0.3), face });
}

// ---------- the second rapper: at the counter, his back to the camera; shifts his weight once ----------
const OAT = D2(OTHER_AT), OTURN = Math.PI + 0.35;
export function otherPose(f: number): Pose3 {
  const shift = ramp(f, 90, 106);
  return stance({ at: OAT, turn: OTURN, weight: 1, open: 0.08, lean: [0, 0.03 * shift],
    head: { turn: OTURN - 0.1 + 0.2 * shift, tilt: 0.04, dy: 0 },
    handR: [0.45, 0.35, 0.2], handL: [-0.45, 0.6, 0.45], elbowR: dl(OTURN, 1, -0.3, -0.3), elbowL: dl(OTURN, -1, -0.3, -0.3), face: OTHER.face });
}

export const POSES = [{ id: "von", pose: vonPose, style: VON.style }, { id: "other", pose: otherPose, style: OTHER.style }];
