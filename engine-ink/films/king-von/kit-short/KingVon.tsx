// King Von short · beat 1 (0-7 s): the hotdog stand. Two characters, one continuous camera, word-by-word captions, the overlay "LAUT ANKLAGE".
//   npx remotion still shorts/king-von/index.ts KingVon out/kv_probe.png --frame=120 --scale=0.5 --gl=swiftshader
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { addSkeletonOverlay, skeletonDebugDefault } from "../../kit/character/debug";
import { roundedBox } from "../../kit/materials";
import { mountWorld } from "./world";
import { POSES, vonPose, otherPose, judgePose, vonLift, gavelUp } from "./acting";
import { dreads, dreadMesh, placeDreads, VON_LOCKS, DURK_LOCKS } from "./dreads";
import { DREAD_DARK, DREAD_LIGHT } from "./cast";
import { cam as camAt, hourAt, shotAt, WIDTH, HEIGHT, OVERLAYS, EV, D_SCALE } from "./layout";
import { CHUNKS } from "./words";
import type { Hour } from "./lights";

export type KingVonProps = { hour?: Hour; skeleton?: boolean; captions?: boolean };

/** the cash bundle: green notes with a paper band, held in the right hand */
const bundle = (() => { let g: THREE.Group | null = null; return () => { if (g) return g; g = new THREE.Group();
  const notes = new THREE.Mesh(roundedBox(0.34, 0.12, 0.18, 0.02), new THREE.MeshStandardMaterial({ color: "#5fae5a", roughness: 0.7 }));
  const band = new THREE.Mesh(roundedBox(0.08, 0.135, 0.195, 0.01), new THREE.MeshStandardMaterial({ color: "#f4ead2", roughness: 0.6 }));
  notes.castShadow = band.castShadow = true; g.add(notes, band); return g; }; })();

/** the gavel: dark wood handle and head (metres) */
const gavel = (() => { let g: THREE.Group | null = null; return () => { if (g) return g; g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: "#4a2a18", roughness: 0.5 });
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.26, 10), m); handle.position.y = 0.08;
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.13, 14), m); head.rotation.z = Math.PI / 2; head.position.y = 0.21;
  handle.castShadow = head.castShadow = true; g.add(handle, head); return g; }; })();

const HAIR = [{ id: "von", pose: vonPose, st: { dark: DREAD_DARK, light: DREAD_LIGHT, locks: VON_LOCKS } }, { id: "other", pose: otherPose, st: { dark: "#16110F", light: "#16110F", locks: DURK_LOCKS } }];
const Inner: React.FC<{ hour: Hour; skeleton: boolean }> = ({ hour, skeleton }) => {
  const F = useCurrentFrame();
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const meshes = useMemo(() => HAIR.map((h) => [dreadMesh(h.st.locks.length * 16), dreadMesh(h.st.locks.length * 16, true)]), []);
  const [handle] = useState(() => delayRender("skies and textures"));
  useEffect(() => { (async () => { try { await W.load(); } catch (e) { console.error(e); }
    advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); })(); }, [W, handle, advance]);

  const s = camAt(F);
  const fwd = new THREE.Vector3(...s.target).sub(new THREE.Vector3(...s.pos)).normalize(), up = new THREE.Vector3(0, 1, 0).applyAxisAngle(fwd, THREE.MathUtils.degToRad(s.roll));
  cam.position.set(...s.pos); cam.up.copy(up); cam.lookAt(...s.target); cam.fov = s.fov; cam.near = 0.05; cam.far = 2500; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  const e = W.update(F, cam, hourAt(F), shotAt(F).set); void hour;

  const camD = W.chars.worldToLocal(cam.position.clone()), keyD = new THREE.Vector3(...e.character.key.dir);
  const env: Env = { cam: [camD.x, camD.y, camD.z], light: [keyD.x, keyD.y, keyD.z], shadow: e.character.shadow, shadowStrength: e.character.shadowStrength, shadowLength: e.character.shadowLength };
  useLayoutEffect(() => {
    const on = POSES.filter((c) => c.on(F)), ids = new Set(on.map((c) => c.id));
    const gs = on.map((c) => { const g = buildCharacter(c.pose(F), c.style, env); if (skeleton) addSkeletonOverlay(g); return g; });
    gs.forEach((g) => W.chars.add(g));
    // the bundle sits in King Von's right hand (hand ball centre + a little forward), turned with his body
    const p = vonPose(F), b = bundle(); b.position.set(p.handR[0], p.handR[1] + 0.12, p.handR[2]); b.rotation.set(0, p.turn + 0.4, 0.25); b.scale.setScalar(1 / D_SCALE); // bundle is in metres, the group in D
    if (ids.has("von") && vonLift(F) > 0.05) W.chars.add(b);
    // the gavel in the judge's right hand: handle along the forearm, head tips forward on the strike
    const q = judgePose(F), gv = gavel(); gv.position.set(q.handR[0], q.handR[1] + 0.05, q.handR[2]); gv.rotation.set(-0.3 - 0.9 * (1 - gavelUp(F)), q.turn, 0); gv.scale.setScalar(1 / D_SCALE);
    if (ids.has("judge")) W.chars.add(gv);
    HAIR.forEach((h, i) => { if (!ids.has(h.id)) return; const all = dreads(h.pose, F, env.cam, h.st); placeDreads(meshes[i][0], all.filter((b) => !b.front)); placeDreads(meshes[i][1], all.filter((b) => b.front)); W.chars.add(...meshes[i]); });
    W.siteLight(W.chars, e);
    invalidate();
    return () => { gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); }); W.chars.remove(b); W.chars.remove(gv); meshes.flat().forEach((m) => W.chars.remove(m)); };
  });
  return null;
};

/** word-by-word captions in short chunks (3-4 words), the current word highlighted */
export const Captions: React.FC = () => {
  const F = useCurrentFrame(), chunk = CHUNKS.find((c) => F >= c[0].f0 - 2 && F < c[c.length - 1].f1 + 4);
  if (!chunk) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 560, pointerEvents: "none" }}>
      <div style={{ maxWidth: 940, textAlign: "center", fontFamily: "Arial Black, Arial, sans-serif", fontSize: 84, lineHeight: 1.12, fontWeight: 900, textTransform: "uppercase" }}>
        {chunk.map((w, i) => { const on = F >= w.f0 && F < w.f1 + 2, shown = F >= w.f0;
          return <span key={i} style={{ color: on ? "#ffd23a" : "#ffffff", opacity: shown ? 1 : 0, WebkitTextStroke: "11px #1a1010", paintOrder: "stroke", margin: "0 14px",
            display: "inline-block", transform: `scale(${on ? 1.08 : 1})` }}>{w.t}</span>; })}
      </div>
    </AbsoluteFill>
  );
};

/** overlays (layout.ts OVERLAYS): a crooked red stamp, or a date card; both pop in with a small overshoot */
const Overlay: React.FC = () => {
  const F = useCurrentFrame(), o = OVERLAYS.find((x) => F >= x.f0 && F < x.f1);
  if (!o) return null;
  const k = Math.min(1, (F - o.f0) / 6), sc = 1.25 - 0.25 * k + 0.06 * Math.sin(Math.min(1, (F - o.f0) / 10) * Math.PI);
  const stamp = o.kind === "stamp";
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 300, pointerEvents: "none" }}>
      <div style={{ transform: `rotate(${stamp ? -4 : 0}deg) scale(${sc})`, opacity: k, padding: "14px 34px", border: stamp ? "10px solid #d8231e" : "none", borderRadius: 18,
        background: stamp ? "rgba(255,248,235,0.92)" : "rgba(20,24,40,0.86)", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: o.text.length > 16 ? 64 : 88,
        color: stamp ? "#d8231e" : "#ffd23a", letterSpacing: 3, textAlign: "center", maxWidth: 960 }}>{o.text}</div>
    </AbsoluteFill>
  );
};

/** the flash on "shot": a short white burst, no weapon and no shooter on screen */
const Flash: React.FC = () => {
  const F = useCurrentFrame(), t = F - EV.shot; if (t < 0 || t > 6) return null;
  return <AbsoluteFill style={{ background: "#fff8e0", opacity: 0.8 * (1 - t / 6), pointerEvents: "none" }} />;
};

export const KingVon: React.FC<KingVonProps> = ({ hour = "afternoon", skeleton, captions = true }) => (
  <AbsoluteFill style={{ backgroundColor: "#cfe3f2" }}>
    <ThreeCanvas width={WIDTH} height={HEIGHT} shadows gl={{ antialias: true, stencil: false, powerPreference: "high-performance" }} camera={{ fov: 80, near: 0.05, far: 2500 }}>
      <Inner hour={hour} skeleton={skeleton ?? skeletonDebugDefault()} />
    </ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0) 62%, rgba(40,20,10,0.24) 100%)", pointerEvents: "none" }} />
    <Flash />
    <Overlay />
    {captions && <Captions />}
  </AbsoluteFill>
);
