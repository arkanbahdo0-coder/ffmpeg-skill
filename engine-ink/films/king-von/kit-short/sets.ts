// King Von short · the two other sets: the COURTROOM (closed room at COURT.at) and the NIGHT STREET (shopfronts down the same street, x < -14).
// Built once with the kit's Builder and painted materials; update(F) moves what moves (folder, stamp, police lights).
// Each set is a group with its own lights: only the active set is visible, so the renderer only pays for the lights it sees.
import * as THREE from "three";
import { Builder } from "../../kit/builder";
import { paintedWood, paintedStone, paintedMetal, flatPaint } from "../../kit/painted_wood";
import { COURT, TABLE, STREET, POLICE, CURB_H, EV } from "./layout";
import { ramp } from "../../kit/character/motion";

/** bold lettering on a canvas, used for signs (emissive: MeshBasicMaterial) and for printed marks */
export const textTex = (lines: string[], bg: string | null, fg: string, w = 1024, h = 256, stroke: string | null = "#2a120a", font = "Arial Black, Arial, sans-serif") => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d")!;
  if (bg) { x.fillStyle = bg; x.fillRect(0, 0, w, h); }
  const fs = Math.floor((h * 0.74) / lines.length); x.font = `900 ${fs}px ${font}`; x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round";
  lines.forEach((l, i) => { const y = (h / lines.length) * (i + 0.5); if (stroke) { x.lineWidth = fs * 0.14; x.strokeStyle = stroke; x.strokeText(l, w / 2, y); } x.fillStyle = fg; x.fillText(l, w / 2, y); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
const glow = (color: string) => new THREE.MeshBasicMaterial({ color, toneMapped: false });
const plate = (tex: THREE.Texture, w: number, h: number, transparent = false) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, transparent }));

// ======================= COURTROOM =======================
export const buildCourt = () => {
  const g = new THREE.Group(), [cx, cz] = COURT.at, W = COURT.w, D = COURT.d, H = COURT.h, back = cz + COURT.benchZ - 1.6;
  const floor = paintedWood({ base: "#b98a5a", width: 0.16, len: 1.6, metres: 3, grain: 0.8, variation: 0.08, nails: false });
  const panel = paintedWood({ base: "#7a4a2c", width: 0.3, metres: 2, grain: 0.7, vertical: true, variation: 0.05, edge: 0.25 });
  const plaster = paintedStone({ base: "#efe3cc", metres: 2, cracks: 0.05, seed: 21, rough: 0.9 });
  const darkWood = paintedWood({ base: "#5b3420", width: 0.2, metres: 2, grain: 0.8, variation: 0.06, edge: 0.3 });
  const leather = flatPaint("#8e2a22", 0.5), brass = paintedMetal("#d9a93a", { rough: 0.3, metal: 0.8 });
  const B = new Builder(), shell = new Builder();
  // shell: floor, walls (dark panels below, plaster above), ceiling. The shell casts no shadow: the sun comes in like through skylights
  shell.box(W, 0.1, D, floor, cx, -0.05, cz, 0);
  for (const [x, z, w, d] of [[cx, cz - D / 2, W, 0.2], [cx, cz + D / 2, W, 0.2], [cx - W / 2, cz, 0.2, D], [cx + W / 2, cz, 0.2, D]] as [number, number, number, number][]) {
    shell.box(w, 1.4, d, panel, x, 0.7, z, 0.02); shell.box(w, H - 1.4, d, plaster, x, 1.4 + (H - 1.4) / 2, z, 0); }
  shell.box(W, 0.12, D, plaster, cx, H + 0.06, cz, 0);
  // platform and the judge's bench (raised desk), the judge's high-backed chair, the witness stand
  B.box(5.2, COURT.platform, 2.6, darkWood, cx, COURT.platform / 2, cz + COURT.benchZ - 0.7, 0.03);
  B.box(4.4, 0.9, 0.5, darkWood, cx, COURT.platform + 0.45, cz + COURT.benchZ + 0.05, 0.04);
  B.box(4.6, 0.08, 0.75, darkWood, cx, COURT.platform + 0.92, cz + COURT.benchZ + 0.05, 0.02);
  B.box(1.6, 0.3, 1.2, darkWood, cx, COURT.platform + 0.15, cz + COURT.benchZ - 0.55, 0.03);   // the step the judge stands on
  B.box(0.95, 1.9, 0.25, leather, cx, COURT.platform + 0.95, cz + COURT.benchZ - 1.05, 0.12);
  B.box(1.4, 1.1, 1.0, darkWood, cx + 2.8, 0.55, cz + COURT.benchZ + 0.3, 0.04);
  // wall emblem behind the bench: a brass ring with crossed bars (invented, no real seal)
  B.cyl(0.62, 0.06, brass, cx, 3.2, back + 0.15, [Math.PI / 2, 0, 0], 32); B.cyl(0.5, 0.07, darkWood, cx, 3.2, back + 0.17, [Math.PI / 2, 0, 0], 32);
  // the bar (railing) between the well and the gallery, gallery benches near the camera
  for (let i = -6; i <= 6; i++) if (Math.abs(i) > 0) B.cyl(0.035, 0.85, brass, cx + i * 0.4, 0.43, cz + 2.3);
  B.box(W - 0.6, 0.08, 0.12, darkWood, cx, 0.9, cz + 2.3, 0.02);
  for (const z of [3.4, 4.6]) for (const s of [-1, 1]) { B.box(3.6, 0.1, 0.5, darkWood, cx + s * 2.6, 0.45, cz + z, 0.03); B.box(3.6, 0.6, 0.08, darkWood, cx + s * 2.6, 0.8, cz + z + 0.25, 0.03); }
  // counsel tables with chairs; the folder and the stamp lie on the right-hand table (TABLE)
  for (const tx of [cx - 2.0, TABLE.at[0] + 0.2]) {
    B.box(TABLE.w, 0.07, TABLE.d, darkWood, tx, TABLE.h, TABLE.at[1], 0.02);
    for (const lx of [-1, 1]) for (const lz of [-1, 1]) B.box(0.07, TABLE.h, 0.07, darkWood, tx + lx * (TABLE.w / 2 - 0.1), TABLE.h / 2, TABLE.at[1] + lz * (TABLE.d / 2 - 0.1), 0.01);
    for (const ox of [-0.5, 0.5]) { B.box(0.48, 0.08, 0.48, leather, tx + ox, 0.48, TABLE.at[1] + 0.75, 0.03); B.box(0.48, 0.6, 0.08, leather, tx + ox, 0.82, TABLE.at[1] + 1.0, 0.03); }
  }
  // a water jug, two books and a microphone on the bench
  B.cyl(0.07, 0.24, flatPaint("#bfe3f5", 0.1), cx - 1.3, COURT.platform + 1.08, cz + COURT.benchZ + 0.1);
  B.box(0.32, 0.07, 0.24, flatPaint("#2f4d8a"), cx + 1.2, COURT.platform + 1.0, cz + COURT.benchZ + 0.1, 0.01); B.box(0.3, 0.06, 0.22, flatPaint("#8a2f2f"), cx + 1.22, COURT.platform + 1.06, cz + COURT.benchZ + 0.1, 0.01);
  B.cyl(0.012, 0.3, paintedMetal("#30343c"), cx + 0.55, COURT.platform + 1.11, cz + COURT.benchZ + 0.1, [0.35, 0, 0]);
  // the gavel's sound block
  B.cyl(0.09, 0.04, darkWood, cx + 0.42, COURT.platform + 0.98, cz + COURT.benchZ + 0.12, [0, 0, 0], 20);
  const furniture = B.done(), room = shell.done(false); g.add(room, furniture);
  // tall windows (glowing panes) on both side walls, ceiling lamps, a wall clock
  for (const s of [-1, 1]) for (const z of [-3.5, 0, 3.5]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.2), glow("#dff0ff")); w.position.set(cx + s * (W / 2 - 0.11), 2.8, cz + z); w.rotation.y = -s * Math.PI / 2; g.add(w);
    const f = new Builder(); f.box(0.06, 2.3, 0.08, darkWood, 0, 0, 0, 0); f.box(0.06, 0.08, 1.2, darkWood, 0, 0, 0, 0); const fr = f.done(false); fr.position.set(cx + s * (W / 2 - 0.13), 2.8, cz + z); g.add(fr); }
  // sun shafts: the low side sun falls through the +x windows in warm beams (two crossed additive planes, fading along the beam)
  const fade = document.createElement("canvas"); fade.width = 8; fade.height = 256; const fc = fade.getContext("2d")!, gr = fc.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.15, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); fc.fillStyle = gr; fc.fillRect(0, 0, 8, 256);
  const shaftM = new THREE.MeshBasicMaterial({ color: "#ffd58a", alphaMap: new THREE.CanvasTexture(fade), transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const beam = new THREE.Vector3(-0.93, -0.34, -0.12).normalize(), BL = 7;
  for (const z of [-3.5, 0, 3.5]) for (const r of [0, Math.PI / 2]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.0, BL), shaftM); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), beam);
    m.rotateY(r); m.position.set(cx + W / 2 - 0.15, 2.8, cz + z).addScaledVector(beam, BL / 2); g.add(m); }
  for (const z of [-3, 1]) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 10), glow("#fff1cc")); l.position.set(cx, H - 0.5, cz + z); g.add(l); }
  const clock = plate(textTex(["12:00"], "#fbf7ee", "#2a2a2a", 512, 512, null), 0.5, 0.5); clock.position.set(cx + 2.6, 3.4, back + 0.12); g.add(clock);
  const warm1 = new THREE.PointLight("#ffd9a0", 9, 12, 1.4); warm1.position.set(cx, H - 0.7, cz - 3); const warm2 = new THREE.PointLight("#ffe6c0", 7, 12, 1.4); warm2.position.set(cx, H - 0.7, cz + 1.5); g.add(warm1, warm2);

  // ---- the folder (hinged lid) and the rubber stamp on the counsel table ----
  const top = TABLE.h + 0.035, fx = TABLE.at[0] - 0.1, fz = TABLE.at[1];
  const folderM = paintedWood({ base: "#e6c27a", width: 0.5, metres: 1, grain: 0.1 }), paper = flatPaint("#fbf8f0", 0.9);
  const folder = new THREE.Group(); folder.position.set(fx, top, fz); g.add(folder);
  const FB = new Builder(); FB.box(0.5, 0.012, 0.36, folderM, 0, 0.006, 0, 0.003); FB.box(0.46, 0.02, 0.32, paper, 0, 0.022, 0, 0.002); folder.add(FB.done());
  const lid = new THREE.Group(); lid.position.set(-0.25, 0.04, 0); folder.add(lid);   // hinge along the left edge
  const LB = new Builder(); LB.box(0.5, 0.012, 0.36, folderM, 0.25, 0, 0, 0.003); lid.add(LB.done());
  const label = plate(textTex(["CASE FILE"], "#fbf3dc", "#3a2a1a", 512, 160, null), 0.3, 0.09); label.rotation.x = -Math.PI / 2; label.position.set(0.25, 0.007, 0); lid.add(label);
  // the smeared stamp mark the stamp leaves when it slides (invented word, red ink)
  const mark = plate(textTex(["CHARGED"], null, "#d0241e", 512, 160, null), 0.32, 0.1, true); mark.rotation.set(-Math.PI / 2, 0, 0.35); mark.position.set(0.05, 0.036, 0.02); folder.add(mark);
  const stamp = new THREE.Group(); g.add(stamp);
  const SB = new Builder(); SB.box(0.12, 0.03, 0.07, flatPaint("#2b2b30"), 0, 0.015, 0, 0.005); SB.cyl(0.016, 0.07, darkWood, 0, 0.065, 0); SB.ball(0.035, flatPaint("#b0302a", 0.4), 0, 0.11, 0); stamp.add(SB.done());

  g.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).receiveShadow = true; });
  return { g, folder, lid, stamp, mark,
    update: (F: number) => {
      // lid: open (lying flat to the left, ~170°) until the slam, then shut with a small bounce
      const shut = ramp(F, EV.folderSlam - 4, EV.folderSlam), bounce = 0.12 * Math.sin(Math.PI * ramp(F, EV.folderSlam, EV.folderSlam + 6));
      lid.rotation.z = (1 - shut) * 2.95 + bounce;
      // the stamp jumps with the slam and slides off the folder, tipping over
      const hop = Math.sin(Math.PI * ramp(F, EV.folderSlam, EV.folderSlam + 6)) * 0.05, s = ramp(F, EV.stampSlide[0], EV.stampSlide[1]);
      stamp.position.set(fx + 0.12 + 0.42 * s, top + 0.04 + hop - 0.03 * s, fz + 0.05 + 0.08 * s); stamp.rotation.set(0, 0.4 + 0.6 * s, -1.2 * s * s);
      mark.visible = F >= EV.stampSlide[0] + 2 && F < 983; (mark.material as THREE.MeshBasicMaterial).opacity = 0.85 * ramp(F, EV.stampSlide[0] + 2, EV.stampSlide[0] + 6);
    } };
};

// ======================= NIGHT STREET =======================
export const buildStreet = () => {
  const g = new THREE.Group(), B = new Builder(), SW = CURB_H;
  const brick = paintedStone({ base: "#a8583c", metres: 1.5, cracks: 0.2, seed: 31 }), brick2 = paintedStone({ base: "#6f6a8a", metres: 1.5, cracks: 0.2, seed: 37 });
  const trim = paintedWood({ base: "#2f3446", width: 0.12, metres: 2, grain: 0.3 }), awn = paintedWood({ base: "#2f6f62", width: 0.2, metres: 2, grain: 0.2 });
  const lampM = paintedMetal("#3b4254", { rough: 0.5, metal: 0.5 });
  const words = ["WINGS", "BARBER", "PHONES", "OPEN 24H", "LOUNGE", "TIRES"], signCols = ["#ff4f7a", "#46e0ff", "#ffd23a", "#7dff6a", "#c58bff", "#ff9a3a"];
  let i = 0;
  for (let x = STREET.x1 - 3; x > STREET.x0; x -= 6.2, i++) {
    const h = 6 + ((i * 37) % 5), m = i % 2 ? brick : brick2;
    B.box(6.0, h, 3, m, x, h / 2, STREET.shopZ - 1.5, 0.04);                                  // shop block
    B.box(4.6, 0.25, 0.3, trim, x, SW + 2.7, STREET.shopZ + 0.1, 0.02);                       // fascia
    B.box(4.8, 0.08, 1.1, awn, x, SW + 2.45, STREET.shopZ + 0.55, 0.02);                      // awning
    const win = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.9), glow(i % 3 ? "#ffcf7a" : "#a6e6ff")); win.position.set(x, SW + 1.35, STREET.shopZ + 0.02); g.add(win);
    const s = plate(textTex([words[i % words.length]], null, signCols[i % signCols.length], 1024, 256, "#14081e"), 2.2, 0.55, true); s.position.set(x, SW + 3.25, STREET.shopZ + 0.05); g.add(s);
    // upper windows (some lit)
    for (let r = 0; r < Math.floor((h - 4) / 1.6); r++) for (let c = -1; c <= 1; c++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), glow((i + r + c) % 3 ? "#26305a" : "#ffd98a")); w.position.set(x + c * 1.7, 4.4 + r * 1.6, STREET.shopZ + 0.02); g.add(w); }
    // the far side of the street
    const hf = 7 + ((i * 53) % 6); B.box(6.0, hf, 3, i % 2 ? brick2 : brick, x - 2, hf / 2, STREET.farZ + 1.5, 0.04);
    for (let r = 0; r < Math.floor(hf / 1.7); r++) for (let c = -1; c <= 1; c++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), glow((i + r + c) % 4 ? "#232c52" : "#ffcf7a")); w.position.set(x - 2 + c * 1.7, 1.2 + r * 1.7, STREET.farZ - 0.02); w.rotation.y = Math.PI; g.add(w); }
  }
  // street lamps with warm heads (they light the street at night)
  const lamps: THREE.PointLight[] = [];
  for (const x of [-19, -29, -39]) { B.cyl(0.07, 4.4, lampM, x, SW + 2.2, 0.25); B.box(0.7, 0.06, 0.06, lampM, x + 0.3, SW + 4.35, 0.25, 0);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), glow("#fff0c8")); b.position.set(x + 0.6, SW + 4.22, 0.25); g.add(b);
    const l = new THREE.PointLight("#ffc27a", 14, 14, 1.3); l.position.set(x + 0.6, SW + 4.0, 0.4); g.add(l); lamps.push(l); }
  // police tape between two lamp posts and a cone (generic words, no department name)
  const tapeTex = textTex(["POLICE LINE  DO NOT CROSS"], "#ffd21a", "#141414", 2048, 128, null); tapeTex.wrapS = THREE.RepeatWrapping; tapeTex.repeat.set(3, 1);
  const tape = new THREE.Mesh(new THREE.PlaneGeometry(10, 0.12), new THREE.MeshBasicMaterial({ map: tapeTex, side: THREE.DoubleSide, toneMapped: false }));
  tape.position.set(-24, SW + 0.95, 0.27); g.add(tape);
  B.cyl(0.05, 0.5, flatPaint("#ff6a1a", 0.5), -21.5, SW + 0.25, 0.9, [0, 0, 0], 12, 0.02); B.cyl(0.05, 0.5, flatPaint("#ff6a1a", 0.5), -26.8, SW + 0.25, 1.0, [0, 0, 0], 12, 0.02);
  // the police car: white and dark blue, light bar on the roof
  const P = new Builder(), white = paintedMetal("#f2f4f8", { rough: 0.3, metal: 0.3 }), navy = paintedMetal("#1d2a52", { rough: 0.3, metal: 0.4 }), glass = new THREE.MeshStandardMaterial({ color: "#7fa6d8", roughness: 0.1, metalness: 0.2 });
  const tyre = flatPaint("#1c1c22", 0.9), rim = paintedMetal("#d8dde4", { rough: 0.25, metal: 0.8 });
  P.box(4.6, 0.62, 1.85, white, 0, 0.62, 0, 0.16); P.box(4.62, 0.2, 1.87, navy, 0, 0.5, 0, 0.05); P.box(2.4, 0.5, 1.7, white, -0.2, 1.15, 0, 0.18); P.box(2.3, 0.4, 1.74, glass, -0.2, 1.15, 0, 0.12);
  for (const [x, z] of [[1.4, 0.88], [-1.4, 0.88], [1.4, -0.88], [-1.4, -0.88]]) { P.cyl(0.36, 0.24, tyre, x, 0.36, z, [Math.PI / 2, 0, 0], 20); P.cyl(0.2, 0.26, rim, x, 0.36, z, [Math.PI / 2, 0, 0], 16); }
  const police = P.done(); police.position.set(POLICE.at[0], 0, POLICE.at[1]); police.rotation.y = 0.25; g.add(police);
  const red = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.3), glow("#ff2a2a")), blue = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.3), glow("#2a6bff"));
  red.position.set(-0.2, 1.48, 0.4); blue.position.set(-0.2, 1.48, -0.4); police.add(red, blue);
  const lr = new THREE.PointLight("#ff2a2a", 0, 16, 1.2), lb = new THREE.PointLight("#2a6bff", 0, 16, 1.2); lr.position.set(-0.2, 2.0, 1.2); lb.position.set(-0.2, 2.0, -1.2); police.add(lr, lb);
  const built = B.done(); g.add(built);
  g.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).receiveShadow = true; });
  return { g, police,
    update: (F: number) => {
      // the light bar flashes from "Police arrested" on: red and blue alternate 4 times a second
      const on = F >= EV.police, ph = Math.floor((F - EV.police) / 4) % 2 === 0;
      (red.material as THREE.MeshBasicMaterial).color.set(on && ph ? "#ff2a2a" : "#5a1a1a"); (blue.material as THREE.MeshBasicMaterial).color.set(on && !ph ? "#2a6bff" : "#1a2a5a");
      lr.intensity = on && ph ? 10 : 0; lb.intensity = on && !ph ? 10 : 0;
      tape.position.x = -24 + 0.03 * Math.sin(F * 0.15);   // the tape sways a little in the wind
    } };
};
