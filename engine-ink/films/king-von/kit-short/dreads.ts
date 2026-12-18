// King Von short · DREADS: hanging locks around the head that swing when the head turns or the body moves.
// Lives in this short (not in kit/): the kit's Hair is a cap, it has no hanging locks.
// Pure function of the frame: each lock tip is a damped spring simulated from SIM frames before f up to f, so any frame renders on its own.
// Units: D, in the characters' group space. Each lock = a chain of beads (alternating colours on twisted locks).
import * as THREE from "three";
import { solvePose, DIM, type Pose3, type V3 } from "../../kit/character/skeleton";

export type Lock = { phi: number; len: number; twist: boolean };
export type DreadStyle = { dark: string; light: string; locks: Lock[]; bead?: number; beads?: number };

/** locks framing the face like the reference photo: phi = angle around the head from the face direction (rad, + = character's left) */
export const VON_LOCKS: Lock[] = [
  { phi: 0.92, len: 1.0, twist: true }, { phi: -0.92, len: 1.0, twist: false }, { phi: 1.18, len: 1.05, twist: true }, { phi: -1.18, len: 1.05, twist: true },
  { phi: 1.45, len: 1.1, twist: false }, { phi: -1.45, len: 1.1, twist: false }, { phi: 1.75, len: 1.1, twist: true }, { phi: -1.75, len: 1.1, twist: false },
  { phi: 2.1, len: 1.15, twist: false }, { phi: -2.1, len: 1.15, twist: true }, { phi: 2.5, len: 1.15, twist: false }, { phi: -2.5, len: 1.15, twist: false }, { phi: Math.PI, len: 1.15, twist: true },
];
export const DURK_LOCKS: Lock[] = [-2.9, -2.5, -2.1, -1.7, -1.3, 1.3, 1.7, 2.1, 2.5, 2.9, Math.PI].map((phi) => ({ phi, len: 0.95, twist: false }));

const SIM = 40, K = 0.06, C = 0.22;   // spring stiffness and damping per frame: ~1 s to settle, one or two visible swings
const R0 = DIM.headR + 0.04;

/** head centre and the direction the locks are laid out from (the face slides half way with the head turn, like the kit's face layer) */
const headAt = (pose: Pose3, cam: V3) => {
  const c = new THREE.Vector3(...cam), to = c.clone().sub(new THREE.Vector3(pose.hips[0], pose.hips[1] + 1.5, pose.hips[2])).normalize();
  const jt = solvePose(pose, to), camAz = Math.atan2(cam[0] - jt.head.x, cam[2] - jt.head.z), ht = pose.head?.turn ?? pose.turn;
  let rel = ht - camAz; rel = Math.atan2(Math.sin(rel), Math.cos(rel));
  return { H: jt.head.clone(), az: camAz + 0.5 * rel };
};
const root = (H: THREE.Vector3, az: number, l: Lock) => { const a = az + l.phi; return new THREE.Vector3(H.x + R0 * 0.92 * Math.sin(a), H.y + 0.12, H.z + R0 * 0.92 * Math.cos(a)); };
const rest = (r: THREE.Vector3, H: THREE.Vector3, l: Lock) => { const out = r.clone().sub(H).setY(0).normalize(); return r.clone().addScaledVector(out, 0.12).add(new THREE.Vector3(0, -l.len, 0)); };

/** bead positions and colours of every lock at frame f */
export function dreads(poseAt: (f: number) => Pose3, f: number, cam: V3, st: DreadStyle) {
  const tips = st.locks.map(() => ({ p: null as THREE.Vector3 | null, v: new THREE.Vector3() }));
  let last = headAt(poseAt(f), cam);
  for (let i = f - SIM; i <= f; i++) {
    const h = i === f ? last : headAt(poseAt(Math.max(0, i)), cam); if (i === f) last = h;
    st.locks.forEach((l, k) => { const t = tips[k], target = rest(root(h.H, h.az, l), h.H, l);
      if (!t.p) { t.p = target.clone(); return; }
      t.v.addScaledVector(target.clone().sub(t.p), K).multiplyScalar(1 - C); t.p.add(t.v); });
  }
  const n = st.beads ?? 13, r = st.bead ?? 0.075, out: { p: THREE.Vector3; color: string; r: number }[] = [];
  st.locks.forEach((l, k) => {
    const a = root(last.H, last.az, l), outDir = a.clone().sub(last.H).setY(0).normalize(), ctrl = a.clone().addScaledVector(outDir, 0.16).add(new THREE.Vector3(0, -0.25, 0)), b = tips[k].p!;
    const curve = new THREE.QuadraticBezierCurve3(a, ctrl, b);
    for (let j = 0; j < n; j++) { const u = j / (n - 1);
      out.push({ p: curve.getPoint(u), color: l.twist ? (j % 2 ? st.light : st.dark) : st.dark, r: r * (1 - 0.25 * u) }); }
  });
  return out;
}

/** one instanced mesh per character, reused every frame */
export const dreadMesh = (count: number) => {
  const m = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshStandardMaterial({ roughness: 0.75, metalness: 0 }), count);
  m.castShadow = true; m.frustumCulled = false; return m;
};
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), CO = new THREE.Color();
export const placeDreads = (m: THREE.InstancedMesh, beads: ReturnType<typeof dreads>) => {
  beads.forEach((b, i) => { S.setScalar(b.r); M.compose(b.p, Q, S); m.setMatrixAt(i, M); m.setColorAt(i, CO.set(b.color)); });
  m.count = beads.length; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
};
