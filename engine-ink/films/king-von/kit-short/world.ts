// King Von short · THE WORLD of beat 1: a hotdog stand on an Atlanta street (invented design, no real logo or name), sidewalk, street, a car.
//   const W = mountWorld(scene, gl); await W.load();   every frame: const e = W.update(F, cam, { a: "afternoon" }); W.siteLight(W.chars, e);
import * as THREE from "three";
import { staticFile } from "remotion";
import { inkOutline, INK } from "../../kit/ink";
import { texBase, texturesReady } from "../../kit/materials";
import { Builder } from "../../kit/builder";
import { paintedWood, paintedStone, paintedMetal, flatPaint } from "../../kit/painted_wood";
import { applySiteLight } from "../../kit/character/paint";
import { mountLights, skyUrls, type Hour, type Lights } from "./lights";
import { STAND, CURB_Z, CURB_H, CAR, carX, D_SCALE, type SetName } from "./layout";
import { buildCourt, buildStreet } from "./sets";

export type HourMix = { a: Hour; b?: Hour; k?: number };

/** bold emissive lettering on a panel (signs are lit, so the sun does not wash them out) */
const signTex = (lines: string[], bg: string, fg: string, w = 1024, h = 256, stroke = "#2a120a") => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d")!;
  x.fillStyle = bg; x.fillRect(0, 0, w, h); x.lineJoin = "round";
  const fs = Math.floor((h * 0.78) / lines.length);
  x.font = `900 ${fs}px Arial Black, Arial, sans-serif`; x.textAlign = "center"; x.textBaseline = "middle";
  lines.forEach((l, i) => { const y = (h / lines.length) * (i + 0.5); x.lineWidth = fs * 0.16; x.strokeStyle = stroke; x.strokeText(l, w / 2, y); x.fillStyle = fg; x.fillText(l, w / 2, y); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
const sign = (lines: string[], bg: string, fg: string, w: number, h: number, px: [number, number] = [1024, 256]) =>
  new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: signTex(lines, bg, fg, px[0], px[1]), toneMapped: false }));
/** red and cream awning stripes */
const stripeTex = (a: string, b: string, n = 14) => {
  const c = document.createElement("canvas"); c.width = 512; c.height = 16; const x = c.getContext("2d")!;
  for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? b : a; x.fillRect((512 / n) * i, 0, 512 / n + 1, 16); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};
/** windows of a background building: a grid of panes, some lit */
const windowsTex = (wall: string, seed: number) => {
  const c = document.createElement("canvas"); c.width = 256; c.height = 512; const x = c.getContext("2d")!; let s = seed;
  const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  x.fillStyle = wall; x.fillRect(0, 0, 256, 512);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { x.fillStyle = r() < 0.25 ? "#ffe6a8" : "#5d7fb8"; x.fillRect(20 + i * 60, 24 + j * 62, 38, 40); x.fillStyle = "rgba(255,255,255,0.35)"; x.fillRect(20 + i * 60, 24 + j * 62, 38, 5); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};

export const mountWorld = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => {
  texBase(staticFile("tex/"));
  gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1.0; gl.localClippingEnabled = true;
  const root = new THREE.Group(), L: Lights = mountLights(scene, gl);

  // ---------- ground: street, curb, sidewalk slabs ----------
  const G = new Builder();
  const asphalt = paintedStone({ base: "#4f5566", metres: 3, cracks: 0.5, seed: 3, rough: 0.9 });
  const slabs = paintedStone({ base: "#dccbb0", metres: 1.2, cracks: 0.25, seed: 7, rough: 0.85 });
  const curbM = paintedStone({ base: "#b8b2a8", metres: 1, cracks: 0.1, seed: 11 });
  G.box(200, 0.1, 30, asphalt, 0, -0.05, CURB_Z + 15, 0);
  G.box(200, CURB_H, CURB_Z - STAND.front + 6, slabs, 0, CURB_H / 2 - 0.0, (CURB_Z + STAND.front - 6) / 2, 0);
  G.box(200, CURB_H + 0.02, 0.22, curbM, 0, (CURB_H + 0.02) / 2 - 0.01, CURB_Z, 0.03);
  // painted lane marks
  const lane = flatPaint("#f4f1e6", 0.6);
  for (let i = -12; i <= 6; i++) G.box(2.2, 0.012, 0.16, lane, i * 4.5, 0.006, CURB_Z + 5.2, 0);
  const ground = G.done(false); root.add(ground);
  const SW = CURB_H; // everything on the sidewalk stands on y = SW

  // ---------- the stand: cream walls, red trim, striped awning, counter, menu boards ----------
  const S = new Builder();
  const wall = paintedWood({ base: "#f3e2c2", width: 0.18, metres: 2, grain: 0.4, vertical: true, variation: 0.05 });
  const red = paintedWood({ base: "#d6382c", width: 0.14, metres: 2, grain: 0.6, variation: 0.06, edge: 0.2 }), redV = paintedWood({ base: "#d6382c", width: 0.12, metres: 2, grain: 0.6, variation: 0.06, vertical: true, edge: 0.2 }), steel = paintedMetal("#b9c2cc", { rough: 0.35, metal: 0.6 });
  const W0 = STAND.x1 - STAND.x0, cx = (STAND.x0 + STAND.x1) / 2, back = STAND.front - STAND.depth;
  S.box(W0, STAND.height, 0.2, wall, cx, SW + STAND.height / 2, back, 0.02);                                   // back wall
  S.box(0.25, STAND.height, STAND.depth, wall, STAND.x0, SW + STAND.height / 2, STAND.front - STAND.depth / 2, 0.03); // side walls
  S.box(0.25, STAND.height, STAND.depth, wall, STAND.x1, SW + STAND.height / 2, STAND.front - STAND.depth / 2, 0.03);
  S.box(W0 + 0.3, 0.5, STAND.depth + 0.2, red, cx, SW + STAND.height + 0.25, STAND.front - STAND.depth / 2, 0.05);   // roof band
  // counter: red front panel with a cream band, steel top
  S.box(W0 - 0.3, STAND.counterH, 0.55, redV, cx, SW + STAND.counterH / 2, STAND.front - 0.28, 0.04);
  S.box(W0 - 0.3, 0.12, 0.6, paintedWood({ base: "#fff1d6", width: 0.12, metres: 2, grain: 0.3 }), cx, SW + STAND.counterH * 0.55, STAND.front - 0.27, 0.03);
  S.box(W0 - 0.2, 0.05, 0.7, steel, cx, SW + STAND.counterH + 0.025, STAND.front - 0.3, 0.015);
  // inside: hotdog roller grill, buns, mustard and ketchup bottles, a soda machine
  S.box(1.1, 0.25, 0.5, steel, -1.2, SW + STAND.counterH + 0.17, STAND.front - 0.35, 0.03);
  for (let i = 0; i < 7; i++) S.cyl(0.035, 0.42, flatPaint(i % 2 ? "#c8552e" : "#b94a26", 0.5), -1.2 + (i - 3) * 0.13, SW + STAND.counterH + 0.33, STAND.front - 0.35, [Math.PI / 2, 0, 0], 10);
  S.box(0.55, 0.14, 0.32, flatPaint("#f0b66a"), -0.15, SW + STAND.counterH + 0.12, STAND.front - 0.38, 0.05);
  S.cyl(0.05, 0.26, flatPaint("#f5c92a", 0.4), 0.55, SW + STAND.counterH + 0.18, STAND.front - 0.3);
  S.cyl(0.05, 0.26, flatPaint("#d8322a", 0.4), 0.7, SW + STAND.counterH + 0.18, STAND.front - 0.3);
  S.box(0.9, 1.9, 0.7, paintedMetal("#2f6fd0", { rough: 0.45, metal: 0.3 }), 2.3, SW + 0.95, back + 0.5, 0.06);
  S.box(0.7, 0.9, 0.05, flatPaint("#e8f2ff", 0.3), 2.3, SW + 1.25, back + 0.87, 0.02);
  // shelves on the back wall with colourful cups
  S.box(3.2, 0.05, 0.3, wall, -0.6, SW + 1.9, back + 0.25, 0.01);
  for (let i = 0; i < 12; i++) S.cyl(0.06, 0.18, flatPaint(["#e8452c", "#f4c12e", "#2f9be0", "#ffffff"][i % 4], 0.5), -2.0 + i * 0.25, SW + 2.02, back + 0.25, [0, 0, 0], 10, 0.075);
  // posts holding the awning
  for (const x of [STAND.x0 + 0.05, STAND.x1 - 0.05]) S.cyl(0.06, STAND.height, red, x, SW + STAND.height / 2, STAND.front + 0.9);
  const stand = S.done(); root.add(stand);
  // the striped awning (one sloped plane, both sides)
  const aw = new THREE.Mesh(new THREE.PlaneGeometry(W0 + 0.4, 1.35), new THREE.MeshStandardMaterial({ map: stripeTex("#e03a2c", "#fff3de"), roughness: 0.8, side: THREE.DoubleSide }));
  aw.position.set(cx, SW + STAND.height - 0.35, STAND.front + 0.45); aw.rotation.x = -Math.PI / 2 + 0.55; aw.castShadow = true; aw.receiveShadow = true; root.add(aw);
  // scalloped edge of the awning
  const E = new Builder(); for (let i = 0; i < 20; i++) E.cyl(0.18, 0.02, flatPaint(i % 2 ? "#fff3de" : "#e03a2c", 0.8), STAND.x0 - 0.1 + i * ((W0 + 0.2) / 19), SW + STAND.height - 0.92, STAND.front + 1.06, [Math.PI / 2, 0, 0], 12);
  root.add(E.done());
  // signs: big roof sign + menu boards (invented words only, no real brand)
  const top = sign(["HOT DOGS"], "#d6382c", "#fff6e0", 3.6, 0.9); top.position.set(cx, SW + STAND.height + 0.95, STAND.front + 0.02); root.add(top);
  const topBack = new Builder(); topBack.box(3.8, 1.05, 0.12, red, cx, SW + STAND.height + 0.95, STAND.front - 0.06, 0.04); root.add(topBack.done());
  const m1 = sign(["CHILI DOG", "FRIES", "SODA"], "#1f2a44", "#ffd23a", 1.3, 0.9, [512, 360]); m1.position.set(-1.1, SW + 2.45, back + 0.12); root.add(m1);
  const m2 = sign(["OPEN"], "#14905a", "#ffffff", 0.8, 0.32, [512, 200]); m2.position.set(1.0, SW + 2.5, back + 0.12); root.add(m2);
  // warm lamp tubes under the awning (a visible warm source)
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, W0 - 0.6, 8), new THREE.MeshBasicMaterial({ color: "#ffe2a0", toneMapped: false }));
  tube.rotation.z = Math.PI / 2; tube.position.set(cx, SW + STAND.height - 0.25, STAND.front - 0.1); root.add(tube);
  const warm = new THREE.PointLight("#ffc070", 6, 7, 1.6); warm.position.set(cx, SW + 2.6, STAND.front + 0.3); root.add(warm);

  // ---------- sidewalk props: trash can, newspaper box, bench, lamp posts, hydrant, trees ----------
  const P = new Builder();
  const green = paintedMetal("#2e7d4f", { rough: 0.55, metal: 0.3 }), lampM = paintedMetal("#3b4254", { rough: 0.5, metal: 0.5 });
  P.cyl(0.28, 0.9, green, -3.0, SW + 0.45, -0.6, [0, 0, 0], 16, 0.3); P.cyl(0.31, 0.06, lampM, -3.0, SW + 0.92, -0.6);
  P.box(0.5, 1.0, 0.45, paintedMetal("#2f62c9", { rough: 0.5, metal: 0.3 }), 1.95, SW + 0.5, -0.4, 0.04); P.box(0.42, 0.3, 0.02, flatPaint("#eaf2ff", 0.2), 1.95, SW + 0.78, -0.17, 0.01);
  P.cyl(0.13, 0.55, paintedMetal("#e33a2b", { rough: 0.45, metal: 0.3 }), 2.6, SW + 0.28, 0.2, [0, 0, 0], 14); P.ball(0.13, paintedMetal("#e33a2b", { rough: 0.45, metal: 0.3 }), 2.6, SW + 0.56, 0.2);
  for (const x of [-4.6, 4.8]) { P.cyl(0.07, 4.4, lampM, x, SW + 2.2, 0.25); P.box(0.7, 0.06, 0.06, lampM, x + 0.3, SW + 4.35, 0.25, 0); }
  const props = P.done(); root.add(props);
  for (const x of [-4.6, 4.8]) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), new THREE.MeshBasicMaterial({ color: "#fff0c8", toneMapped: false })); b.position.set(x + 0.6, SW + 4.22, 0.25); root.add(b); }
  const T = new Builder(); const leaf = [flatPaint("#3f9a4a", 0.8), flatPaint("#57b25a", 0.8)];
  for (const [x, z, s] of [[-6.2, -3.2, 1.1], [6.6, -3.0, 1.2], [-9.5, -4.5, 1.3], [10, -5, 1.4]] as [number, number, number][]) {
    T.cyl(0.14 * s, 2.6 * s, paintedWood({ base: "#7a5232", width: 0.06, metres: 1, grain: 1, vertical: true }), x, SW + 1.3 * s, z);
    T.ball(1.2 * s, leaf[0], x, SW + 3.2 * s, z); T.ball(0.9 * s, leaf[1], x + 0.6 * s, SW + 3.7 * s, z + 0.3); T.ball(0.85 * s, leaf[1], x - 0.7 * s, SW + 3.5 * s, z + 0.2); }
  root.add(T.done());

  // ---------- background: city blocks behind the stand ----------
  const B = new Builder();
  const blocks: [number, number, number, number, string][] = [[-9, 9, 6, -10, "#e9c39a"], [-2.5, 13, 7, -13, "#c9d6ea"], [4.5, 11, 6, -11, "#f0d9b8"], [11, 15, 7, -14, "#d8c0d8"], [-15, 12, 7, -13, "#cfe0d0"]];
  blocks.forEach(([x, h, w, z, c], i) => { const m = new THREE.MeshStandardMaterial({ map: windowsTex(c, 3 + i * 17), roughness: 0.9 }); B.box(w, h, 4, m, x, h / 2, z, 0.05); });
  const city = B.done(false); root.add(city);

  // ---------- the car: dark sedan at the curb, foreground left, pulls away to -x ----------
  const C = new Builder(), body = paintedMetal("#2a2f3a", { rough: 0.3, metal: 0.4 }), glass = new THREE.MeshStandardMaterial({ color: "#7fa6d8", roughness: 0.1, metalness: 0.2 });
  const tyre = flatPaint("#1c1c22", 0.9), rim = paintedMetal("#d8dde4", { rough: 0.25, metal: 0.8 }), chrome = paintedMetal("#e4e8ee", { rough: 0.2, metal: 0.9 });
  C.box(CAR.len, 0.62, CAR.wid, body, 0, 0.62, 0, 0.16); C.box(CAR.len * 0.52, 0.5, CAR.wid * 0.9, body, -0.2, 1.15, 0, 0.18);
  C.box(CAR.len * 0.5, 0.4, CAR.wid * 0.92, glass, -0.2, 1.15, 0, 0.12);
  C.box(0.06, 0.18, 0.4, flatPaint("#fff6d6", 0.2), CAR.len / 2, 0.68, 0.6, 0.02); C.box(0.06, 0.18, 0.4, flatPaint("#fff6d6", 0.2), CAR.len / 2, 0.68, -0.6, 0.02);
  C.box(0.06, 0.14, 0.36, flatPaint("#e0302a", 0.3), -CAR.len / 2, 0.72, 0.62, 0.02); C.box(0.06, 0.14, 0.36, flatPaint("#e0302a", 0.3), -CAR.len / 2, 0.72, -0.62, 0.02);
  C.box(CAR.len + 0.05, 0.08, CAR.wid + 0.04, chrome, 0, 0.36, 0, 0.03);
  for (const [x, z] of [[1.35, 0.85], [-1.35, 0.85], [1.35, -0.85], [-1.35, -0.85]]) { C.cyl(0.36, 0.24, tyre, x, 0.36, z, [Math.PI / 2, 0, 0], 20); C.cyl(0.2, 0.26, rim, x, 0.36, z, [Math.PI / 2, 0, 0], 16); }
  const car = C.done(); car.rotation.y = Math.PI; root.add(car);

  // everything built so far except the ground belongs to the stand set
  const standG = new THREE.Group(); [...root.children].filter((c) => c !== ground).forEach((c) => standG.add(c)); root.add(standG);
  const court = buildCourt(), street = buildStreet(); root.add(court.g, street.g);
  root.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).receiveShadow = true; });
  inkOutline(root, { width: 0.02, min: 3.2, max: 7 });   // pirate example settings, on every set piece
  // ---- living things on the stand set: steam off the roller grill, pigeons pecking on the sidewalk ----
  const steamM = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.35, depthWrite: false });
  const steam = Array.from({ length: 7 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), steamM.clone()); standG.add(m); return m; });
  const pigeonM = new THREE.MeshStandardMaterial({ color: "#8a8f9c", roughness: 0.8 }), neckM = new THREE.MeshStandardMaterial({ color: "#5d6f74", roughness: 0.6 });
  const pigeons = ([[0.2, -0.15, 2.6], [0.95, -0.8, -2.2], [-0.95, -0.2, 0.9]] as const).map(([x, z, r]) => {
    const g = new THREE.Group(); g.position.set(x, SW, z); g.rotation.y = r;
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 10), pigeonM); body.scale.set(0.8, 0.75, 1.35); body.position.y = 0.09;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 8), neckM); head.position.set(0, 0.17, 0.1);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.015, 0.1), pigeonM); tail.position.set(0, 0.1, -0.14); tail.rotation.x = 0.4;
    body.castShadow = head.castShadow = true; g.add(body, head, tail); standG.add(g); return { g, head, x, z };
  });
  scene.add(root);
  // the characters' group stands on the sidewalk, 1 unit = 1 D
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); chars.position.y = SW; root.add(chars);

  return { root, L, chars, car,
    load: async () => { await L.load(skyUrls(staticFile)); await texturesReady(); },
    update: (F: number, cam: THREE.PerspectiveCamera, h: HourMix, set: SetName) => {
      const e = L.blend(h.a, h.b ?? h.a, h.k ?? 0), kN = (h.a === "night" ? 1 - (h.k ?? 0) : 0) + (h.b === "night" ? (h.k ?? 0) : 0);
      standG.visible = set === "stand"; street.g.visible = set === "street"; court.g.visible = set === "court"; ground.visible = set !== "court";
      car.position.set(carX(F), 0, CAR.at[1]); court.update(F); street.update(F);
      steam.forEach((m, i) => { const q = ((F + i * 9) % 63) / 63; m.position.set(-1.2 + 0.25 * Math.sin(i * 2.1 + q * 3), SW + STAND.counterH + 0.42 + 0.9 * q, STAND.front - 0.35 + 0.1 * Math.cos(i));
        m.scale.setScalar(0.6 + 2.2 * q); (m.material as THREE.MeshBasicMaterial).opacity = 0.32 * Math.sin(Math.PI * q) * (1 - 0.6 * kN); });
      pigeons.forEach((p, i) => { const c = (F + i * 17) % 37, peck = c < 6 ? Math.sin((Math.PI * c) / 6) : 0, hop = (F + i * 29) % 90 < 8;
        p.head.position.set(0, 0.17 - 0.12 * peck, 0.1 + 0.07 * peck); p.g.position.set(p.x + (hop ? 0.004 * ((F + i * 29) % 90) : 0) + 0.12 * Math.sin((2 * Math.PI * F) / 1230 + i), SW + (hop ? 0.05 * Math.sin((Math.PI * ((F + i * 29) % 90)) / 8) : 0), p.z); });
      L.light.fit(cam, 22, 12); scene.userData.camera = cam;
      INK.color.set("#24120a").lerp(new THREE.Color("#070b1e"), kN);
      return { ...e, night: kN };
    },
    siteLight: (group: THREE.Object3D, e: { character: { color: string; ambient: string } }) => {
      const p = group.worldToLocal(warm.getWorldPosition(new THREE.Vector3()));
      applySiteLight(group, { color: e.character.color, ambient: e.character.ambient, lamps: [{ pos: [p.x, p.y, p.z], color: "#ffc070", strength: 0.35, reach: 5 / D_SCALE }] });
    },
  };
};
