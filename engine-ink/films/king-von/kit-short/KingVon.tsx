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
import { POSES, vonPose, otherPose } from "./acting";
import { dreads, dreadMesh, placeDreads, VON_LOCKS, DURK_LOCKS } from "./dreads";
import { DREAD_DARK, DREAD_LIGHT } from "./cast";
import { standCam, WIDTH, HEIGHT, OVERLAY_PROSECUTORS, D_SCALE } from "./layout";
import { WORDS_1 } from "./words";
import type { Hour } from "./lights";

export type KingVonProps = { hour?: Hour; skeleton?: boolean; captions?: boolean };

/** the cash bundle: green notes with a paper band, held in the right hand */
const bundle = (() => { let g: THREE.Group | null = null; return () => { if (g) return g; g = new THREE.Group();
  const notes = new THREE.Mesh(roundedBox(0.34, 0.12, 0.18, 0.02), new THREE.MeshStandardMaterial({ color: "#5fae5a", roughness: 0.7 }));
  const band = new THREE.Mesh(roundedBox(0.08, 0.135, 0.195, 0.01), new THREE.MeshStandardMaterial({ color: "#f4ead2", roughness: 0.6 }));
  notes.castShadow = band.castShadow = true; g.add(notes, band); return g; }; })();

const HAIR = [{ pose: vonPose, st: { dark: DREAD_DARK, light: DREAD_LIGHT, locks: VON_LOCKS } }, { pose: otherPose, st: { dark: "#16110F", light: "#16110F", locks: DURK_LOCKS } }];
const Inner: React.FC<{ hour: Hour; skeleton: boolean }> = ({ hour, skeleton }) => {
  const F = useCurrentFrame();
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  const meshes = useMemo(() => HAIR.map((h) => [dreadMesh(h.st.locks.length * 16), dreadMesh(h.st.locks.length * 16, true)]), []);
  const [handle] = useState(() => delayRender("skies and textures"));
  useEffect(() => { (async () => { try { await W.load(); } catch (e) { console.error(e); }
    advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); })(); }, [W, handle, advance]);

  const s = standCam(F);
  const fwd = new THREE.Vector3(...s.target).sub(new THREE.Vector3(...s.pos)).normalize(), up = new THREE.Vector3(0, 1, 0).applyAxisAngle(fwd, THREE.MathUtils.degToRad(s.roll));
  cam.position.set(...s.pos); cam.up.copy(up); cam.lookAt(...s.target); cam.fov = s.fov; cam.near = 0.05; cam.far = 2500; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  const e = W.update(F, cam, { a: hour });

  const camD = W.chars.worldToLocal(cam.position.clone()), keyD = new THREE.Vector3(...e.character.key.dir);
  const env: Env = { cam: [camD.x, camD.y, camD.z], light: [keyD.x, keyD.y, keyD.z], shadow: e.character.shadow, shadowStrength: e.character.shadowStrength, shadowLength: e.character.shadowLength };
  useLayoutEffect(() => {
    const gs = POSES.map((c) => { const g = buildCharacter(c.pose(F), c.style, env); if (skeleton) addSkeletonOverlay(g); return g; });
    gs.forEach((g) => W.chars.add(g));
    // the bundle sits in King Von's right hand (hand ball centre + a little forward), turned with his body
    const p = vonPose(F), b = bundle(); b.position.set(p.handR[0], p.handR[1] + 0.12, p.handR[2]); b.rotation.set(0, p.turn + 0.4, 0.25); b.scale.setScalar(1 / D_SCALE); W.chars.add(b); // bundle is in metres, the group in D
    HAIR.forEach((h, i) => { const all = dreads(h.pose, F, env.cam, h.st); placeDreads(meshes[i][0], all.filter((b) => !b.front)); placeDreads(meshes[i][1], all.filter((b) => b.front)); W.chars.add(...meshes[i]); });
    W.siteLight(W.chars, e);
    invalidate();
    return () => { gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); }); W.chars.remove(b); meshes.flat().forEach((m) => W.chars.remove(m)); };
  });
  return null;
};

/** word-by-word captions in short chunks (3-4 words), the current word highlighted */
const Captions: React.FC = () => {
  const F = useCurrentFrame(), chunk = WORDS_1.find((c) => F >= c[0].f0 - 2 && F < c[c.length - 1].f1 + 4);
  if (!chunk) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 560, pointerEvents: "none" }}>
      <div style={{ maxWidth: 940, textAlign: "center", fontFamily: "Arial Black, Arial, sans-serif", fontSize: 84, lineHeight: 1.12, fontWeight: 900, textTransform: "uppercase" }}>
        {chunk.map((w, i) => { const on = F >= w.f0 && F < w.f1 + 2, shown = F >= w.f0;
          return <span key={i} style={{ color: on ? "#ffd23a" : "#ffffff", opacity: shown ? 1 : 0, WebkitTextStroke: "11px #1a1010", paintOrder: "stroke", marginRight: 22,
            display: "inline-block", transform: `scale(${on ? 1.08 : 1})` }}>{w.t}</span>; })}
      </div>
    </AbsoluteFill>
  );
};

/** the overlay stamp "LAUT ANKLAGE": pops in with a small overshoot */
const Overlay: React.FC = () => {
  const F = useCurrentFrame(), [a, b] = OVERLAY_PROSECUTORS;
  if (F < a || F >= b) return null;
  const k = Math.min(1, (F - a) / 6), sc = 1.25 - 0.25 * k + 0.06 * Math.sin(Math.min(1, (F - a) / 10) * Math.PI);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 300, pointerEvents: "none" }}>
      <div style={{ transform: `rotate(-4deg) scale(${sc})`, opacity: k, padding: "14px 34px", border: "10px solid #d8231e", borderRadius: 18, background: "rgba(255,248,235,0.92)",
        fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: 92, color: "#d8231e", letterSpacing: 4 }}>LAUT ANKLAGE</div>
    </AbsoluteFill>
  );
};

export const KingVon: React.FC<KingVonProps> = ({ hour = "afternoon", skeleton, captions = true }) => (
  <AbsoluteFill style={{ backgroundColor: "#cfe3f2" }}>
    <ThreeCanvas width={WIDTH} height={HEIGHT} shadows gl={{ antialias: true, stencil: false, powerPreference: "high-performance" }} camera={{ fov: 80, near: 0.05, far: 2500 }}>
      <Inner hour={hour} skeleton={skeleton ?? skeletonDebugDefault()} />
    </ThreeCanvas>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0) 62%, rgba(40,20,10,0.24) 100%)", pointerEvents: "none" }} />
    <Overlay />
    {captions && <Captions />}
  </AbsoluteFill>
);
