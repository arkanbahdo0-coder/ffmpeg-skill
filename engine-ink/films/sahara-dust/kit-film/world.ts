// The Sahara-dust film's sets, built once: the Bodélé salt flat (origin), the Amazon forest (x = 300) and the study with
// the map table (x = 600). The fog hides each set from the others. Units are metres, y is up, cameras mostly look -z.
import * as THREE from 'three';
import { boxUVs, canvasTexture, paint, planeUVs } from '../../engine/paint';
import { PuffSystem, Puff, Rain } from '../../engine/vfx';
import { rng } from '../../engine/util';

const R = rng(77);
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

// ---------------------------------------------------------------- spots
export const DESERT = V(0, 0, 0);
export const FOREST = V(300, 0, 0);
export const STUDY = V(600, 0, 0);
/** the host's mark on the salt flat, the sign beside him */
export const MARK = V(0, 0, 2);
export const SIGN = V(1.5, 0, 1.2);
/** the forest ranger's mark, the soil block, the river */
export const RANGER = FOREST.clone().add(V(-1.3, 0, 2.4));
export const SOIL = FOREST.clone().add(V(0.9, 0, 2.2));
/** the desk top centre in the study, the scale, the easel */
export const DESK = STUDY.clone().add(V(0, 0.92, 0));
export const SCALE = STUDY.clone().add(V(3.4, 0, 0.2));
export const EASEL = STUDY.clone().add(V(-3.2, 0, 0.4));
export const HOST_STUDY = STUDY.clone().add(V(-1.7, 0, 1.3));
export const SUN_DIR = V(0.45, 0.62, 0.55).normalize();
export const MOON_DIR = V(0.3, 0.6, -0.7).normalize();

/** map projection: lon -85..55, lat -40..40 onto the 2.8 x 1.6 m map on the desk (x east, -z north) */
export const MAP_W = 2.8;
export const MAP_H = 1.6;
export function mapPt(lon: number, lat: number, lift = 0.004) {
  return DESK.clone().add(V(((lon + 85) / 140 - 0.5) * MAP_W, lift, -((lat + 40) / 80 - 0.5) * MAP_H));
}
export const BODELE = mapPt(17.8, 16.8);
export const AMAZON = mapPt(-62, -4);

function mesh(g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], parent: THREE.Object3D, x = 0, y = 0, z = 0, shadow = true) {
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z);
  o.castShadow = shadow;
  o.receiveShadow = true;
  parent.add(o);
  return o;
}
function box(w: number, h: number, d: number, m: THREE.Material | THREE.Material[], parent: THREE.Object3D, x: number, y: number, z: number) {
  const g = new THREE.BoxGeometry(w, h, d);
  boxUVs(g, w, h, d, R);
  return mesh(g, m, parent, x, y, z);
}
const flat = (c: string, o: Partial<THREE.MeshStandardMaterialParameters> = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, ...o });

/** A board whose text changes: drawn again only when the text does. */
export class Board {
  mesh: THREE.Mesh;
  private tex: THREE.CanvasTexture;
  private cur = '';
  constructor(
    parent: THREE.Object3D,
    w: number,
    h: number,
    private style: { bg: string; fg: string; border?: string; font?: number; sub?: string },
    text: string,
  ) {
    const cv = document.createElement('canvas');
    cv.width = 512;
    cv.height = Math.round((512 * h) / w);
    this.tex = new THREE.CanvasTexture(cv);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = 8;
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: this.tex, roughness: 0.7 }));
    this.mesh.castShadow = true;
    parent.add(this.mesh);
    this.set(text);
  }
  set(text: string) {
    if (text === this.cur) return;
    this.cur = text;
    const cv = this.tex.image as HTMLCanvasElement;
    const c = cv.getContext('2d')!;
    const { bg, fg, border, font, sub } = this.style;
    c.fillStyle = bg;
    c.fillRect(0, 0, cv.width, cv.height);
    c.strokeStyle = border ?? '#1b1410';
    c.lineWidth = 18;
    c.strokeRect(9, 9, cv.width - 18, cv.height - 18);
    c.fillStyle = fg;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const lines = text.split('\n');
    const fs = font ?? Math.min(130, (cv.height * 0.62) / lines.length);
    c.font = `900 ${fs}px Inter`;
    lines.forEach((l, i) => {
      let size = fs;
      while (c.measureText(l).width > cv.width * 0.86 && size > 20) c.font = `900 ${(size -= 4)}px Inter`;
      c.fillText(l, cv.width / 2, cv.height / 2 + (i - (lines.length - 1) / 2) * fs * 1.1 - (sub ? fs * 0.25 : 0));
      c.font = `900 ${fs}px Inter`;
    });
    if (sub) {
      let ss = fs * 0.36;
      c.font = `700 ${ss}px Inter`;
      while (c.measureText(sub).width > cv.width * 0.86 && ss > 12) c.font = `700 ${(ss -= 2)}px Inter`;
      c.fillText(sub, cv.width / 2, cv.height * 0.84);
    }
    this.tex.needsUpdate = true;
  }
}

/** a painted salt flat: cracked white diatomite plates with dark seams, sand drifts between */
function saltTex() {
  return canvasTexture(
    1024,
    1024,
    (c) => {
      c.fillStyle = '#e9dcc0';
      c.fillRect(0, 0, 1024, 1024);
      const r = rng(5);
      for (let i = 0; i < 900; i++) {
        c.fillStyle = `rgba(${200 + r() * 40},${170 + r() * 40},${120 + r() * 30},${0.15 + r() * 0.2})`;
        c.beginPath();
        c.ellipse(r() * 1024, r() * 1024, 10 + r() * 60, 4 + r() * 20, r() * 3, 0, 7);
        c.fill();
      }
      // polygon cracks
      c.strokeStyle = 'rgba(70,45,25,0.75)';
      c.lineWidth = 5;
      for (let gx = 0; gx < 8; gx++)
        for (let gy = 0; gy < 8; gy++) {
          const cx = gx * 128 + 64 + (r() - 0.5) * 50;
          const cy = gy * 128 + 64 + (r() - 0.5) * 50;
          c.beginPath();
          const n = 5 + Math.floor(r() * 3);
          for (let k = 0; k <= n; k++) {
            const a = (k / n) * Math.PI * 2 + r() * 0.3;
            const rr = 58 + r() * 18;
            const x = cx + Math.cos(a) * rr;
            const y = cy + Math.sin(a) * rr;
            if (k === 0) c.moveTo(x, y);
            else c.lineTo(x, y);
          }
          c.stroke();
        }
      c.fillStyle = 'rgba(255,255,255,0.35)';
      for (let i = 0; i < 400; i++) c.fillRect(r() * 1024, r() * 1024, 3, 3);
    },
    [1, 1],
  );
}

/** the map on the desk: ocean, Africa (Sahara yellow, Chad marked), South America (Amazon green), labels */
const AFRICA: [number, number][] = [[-17, 21], [-16, 28], [-10, 30], [-6, 35.8], [10, 37], [11, 33], [20, 31], [25, 31.5], [32, 31], [34, 28], [35, 24], [38, 18], [43, 12], [51, 12], [44, 2], [40, -3], [40, -11], [35, -24], [33, -27], [27, -34], [20, -35], [18, -32], [14, -23], [12, -17], [13, -6], [9, -1], [9, 4], [5, 6], [-2, 5], [-8, 4.5], [-13, 8], [-17, 14]];
const SAMERICA: [number, number][] = [[-77, 8], [-72, 12], [-62, 10.5], [-52, 5], [-50, 0], [-44, -2.5], [-35, -6], [-39, -13], [-41, -22], [-48, -26], [-53, -34], [-58, -38.5], [-62, -40], [-72, -40], [-71, -30], [-70, -18], [-76, -14], [-81, -6], [-80, -1], [-77, 4]];
const AMAZON_POLY: [number, number][] = [[-75, 2], [-66, 5], [-55, 3], [-50, -1], [-52, -9], [-60, -12], [-70, -12], [-76, -7]];
const SAHARA_POLY: [number, number][] = [[-16, 18], [-15, 27], [-8, 30], [10, 32], [25, 30.5], [33, 29], [35, 23], [33, 16], [20, 15], [5, 16], [-10, 16]];
function mapTex() {
  const Wp = 2048;
  const Hp = Math.round((Wp * MAP_H) / MAP_W);
  const P = ([lon, lat]: [number, number]): [number, number] => [((lon + 85) / 140) * Wp, (1 - (lat + 40) / 80) * Hp];
  return canvasTexture(Wp, Hp, (c) => {
    c.fillStyle = '#3f8fb8';
    c.fillRect(0, 0, Wp, Hp);
    c.strokeStyle = 'rgba(255,255,255,0.18)';
    c.lineWidth = 3;
    for (let y = 30; y < Hp; y += 46) {
      c.beginPath();
      for (let x = 0; x <= Wp; x += 20) c.lineTo(x, y + Math.sin(x * 0.03 + y) * 6);
      c.stroke();
    }
    const poly = (pts: [number, number][], fill: string, stroke = '#1b1410', lw = 9) => {
      c.beginPath();
      pts.forEach((p, i) => (i ? c.lineTo(...P(p)) : c.moveTo(...P(p))));
      c.closePath();
      c.fillStyle = fill;
      c.fill();
      if (lw) {
        c.strokeStyle = stroke;
        c.lineWidth = lw;
        c.lineJoin = 'round';
        c.stroke();
      }
    };
    poly(AFRICA, '#c9a66b');
    poly(SAMERICA, '#8fae5a');
    poly(SAHARA_POLY, '#f0cf7e', '#000', 0);
    poly(AMAZON_POLY, '#2f7d3a', '#000', 0);
    // speckle on the land
    const r = rng(9);
    for (let i = 0; i < 1600; i++) {
      c.fillStyle = `rgba(60,40,20,${0.05 + r() * 0.08})`;
      c.fillRect(r() * Wp, r() * Hp, 4, 4);
    }
    poly(AFRICA, 'rgba(0,0,0,0)');
    poly(SAMERICA, 'rgba(0,0,0,0)');
    c.fillStyle = '#1b1410';
    c.textAlign = 'center';
    const lab = (t: string, lon: number, lat: number, s: number, col = '#1b1410') => {
      c.font = `900 ${s}px Inter`;
      c.fillStyle = col;
      c.fillText(t, ...P([lon, lat]));
    };
    lab('SAHARA', 8, 23, 70, '#6a4a1a');
    lab('AFRICA', 22, 2, 60, '#5a3a1a');
    lab('AMAZON', -62, -2, 56, '#f4f0d8');
    lab('SOUTH AMERICA', -58, -22, 46, '#2a3a1a');
    lab('ATLANTIC OCEAN', -30, 4, 56, '#e8f4fa');
    lab('CHAD', 18.5, 11.5, 40, '#5a2a1a');
  });
}

/** diatoms under the lens: round and pennate shells of fossil algae, glassy lines */
function diatomTex() {
  return canvasTexture(512, 512, (c) => {
    c.fillStyle = '#f6efdc';
    c.fillRect(0, 0, 512, 512);
    const r = rng(12);
    for (let i = 0; i < 14; i++) {
      const x = 60 + r() * 392;
      const y = 60 + r() * 392;
      c.save();
      c.translate(x, y);
      c.rotate(r() * 3);
      c.strokeStyle = '#3a6a8a';
      c.lineWidth = 5;
      c.fillStyle = i % 2 ? '#bfe2ee' : '#d8ecd0';
      if (i % 2) {
        const rr = 34 + r() * 26;
        c.beginPath();
        c.arc(0, 0, rr, 0, 7);
        c.fill();
        c.stroke();
        c.lineWidth = 2.5;
        for (let k = 0; k < 16; k++) {
          const a = (k / 16) * Math.PI * 2;
          c.beginPath();
          c.moveTo(Math.cos(a) * rr * 0.25, Math.sin(a) * rr * 0.25);
          c.lineTo(Math.cos(a) * rr * 0.92, Math.sin(a) * rr * 0.92);
          c.stroke();
        }
      } else {
        const L = 60 + r() * 40;
        c.beginPath();
        c.ellipse(0, 0, L, L * 0.24, 0, 0, 7);
        c.fill();
        c.stroke();
        c.lineWidth = 2.5;
        for (let k = -6; k <= 6; k++) {
          c.beginPath();
          c.moveTo(k * L * 0.13, -L * 0.2);
          c.lineTo(k * L * 0.13, L * 0.2);
          c.stroke();
        }
      }
      c.restore();
    }
  });
}

/** the soil block's face: dark topsoil, red clay, yellow phosphorus specks thinning with depth */
function soilTex() {
  return canvasTexture(512, 384, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 384);
    g.addColorStop(0, '#3a2a1c');
    g.addColorStop(0.22, '#5a3a22');
    g.addColorStop(0.5, '#a0522d');
    g.addColorStop(1, '#c0703a');
    c.fillStyle = g;
    c.fillRect(0, 0, 512, 384);
    const r = rng(14);
    for (let i = 0; i < 260; i++) {
      c.fillStyle = `rgba(30,15,5,${0.2 + r() * 0.3})`;
      c.beginPath();
      c.arc(r() * 512, r() * 384, 2 + r() * 6, 0, 7);
      c.fill();
    }
    c.strokeStyle = '#2a180c';
    c.lineWidth = 6;
    for (let i = 0; i < 7; i++) {
      c.beginPath();
      let x = 40 + r() * 430;
      c.moveTo(x, 0);
      for (let y = 0; y < 140; y += 20) c.lineTo((x += (r() - 0.5) * 30), y);
      c.stroke();
    }
    c.fillStyle = '#1b1410';
    c.fillRect(0, 0, 512, 10);
  });
}

export interface World {
  lake: THREE.Mesh; // the old lake's water over the salt flat: y and opacity per shot
  dust: PuffSystem; // dust clouds on the flat
  forestDust: THREE.InstancedMesh; // dust specks falling on the forest
  rain: Rain;
  pDots: THREE.InstancedMesh; // phosphorus specks washing out of the soil block
  band: THREE.Mesh; // the dust band across the map, grown with drawRange
  bandCount: number;
  pin: THREE.Group;
  spotGlow: THREE.Mesh;
  spotTag: Board;
  sat: THREE.Group;
  satCone: THREE.Mesh;
  beam: THREE.Group; // the balance's beam (rotation.z), its pans hang from it
  panL: THREE.Group;
  panR: THREE.Group;
  sack: THREE.Group;
  bucketWater: THREE.Mesh;
  pie: THREE.Mesh; // the pie's filled slice, rebuilt by setPie
  pieK: number;
  arrows: THREE.Mesh[]; // wind arrows between the ranges
  counter: Board; // the host's tally board in the desert
  tagSack: Board;
  calendar: Board;
  jar: THREE.Mesh; // the dust jar beside the calendar (scale.y)
  wings: THREE.Mesh[];
  butterfly: THREE.Group;
  lens: THREE.Group;
  leaves: THREE.MeshStandardMaterial[]; // the forest's leaves: their colour fades in the what-if
  lampLight: THREE.PointLight;
  lampGlass: THREE.MeshStandardMaterial;
  sun: THREE.Mesh;
}

export function buildWorld(scene: THREE.Scene, dustPuffs: Puff[]): World {
  const root = new THREE.Group();
  scene.add(root);
  const ink = flat('#1b1410');

  // ================================================================ DESERT: the Bodélé salt flat
  const salt = new THREE.MeshStandardMaterial({ map: saltTex(), roughness: 0.95 });
  const sg = new THREE.PlaneGeometry(400, 400);
  planeUVs(sg, 9, 9);
  sg.rotateX(-Math.PI / 2);
  mesh(sg, salt, root, 0, 0, 0, false);
  // sand dunes in rows, near and far, so the ground has depth
  const sandM = flat('#e2b06a', { roughness: 1 });
  for (let i = 0; i < 26; i++) {
    const x = (R() - 0.5) * 90;
    const z = -10 - R() * 110;
    if (Math.abs(x) < 6 && z > -30) continue;
    const d = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), sandM);
    d.scale.set(4 + R() * 9, 0.8 + R() * 2.2, 2 + R() * 4);
    d.position.set(x, 0, z);
    d.castShadow = d.receiveShadow = true;
    root.add(d);
  }
  // the two ranges (Tibesti left, Ennedi right) narrowing towards the flat: dark rock cones
  const rock = flat('#6b4a36', { flatShading: true, roughness: 1 });
  const rock2 = flat('#8a5e3e', { flatShading: true, roughness: 1 });
  for (const side of [-1, 1])
    for (let i = 0; i < 16; i++) {
      const z = -18 - i * 9 - R() * 4;
      const x = side * (12 + i * 1.6 + R() * 4);
      const h = 7 + R() * 12 + i * 0.6;
      const c = new THREE.Mesh(new THREE.ConeGeometry(4 + R() * 5, h, 7, 1), i % 2 ? rock : rock2);
      c.position.set(x, h / 2 - 0.5, z);
      c.rotation.y = R() * 3;
      c.castShadow = c.receiveShadow = true;
      root.add(c);
    }
  // foreground clutter: rocks, dry bones of an old shore (pale ridges), a cracked boat rib
  for (let i = 0; i < 40; i++) {
    const x = (R() - 0.5) * 22;
    const z = 6 - R() * 26;
    if (Math.abs(x) < 1.2 && z > -1 && z < 4) continue;
    const s = 0.12 + R() * 0.35;
    const g = new THREE.DodecahedronGeometry(s, 0);
    const m = mesh(g, i % 3 ? rock2 : rock, root, x, s * 0.5, z);
    m.rotation.set(R() * 3, R() * 3, R() * 3);
  }
  // shells of the old lake, white spirals scattered on the flat (fossil snails)
  const shellM = flat('#fbf6ea');
  for (let i = 0; i < 30; i++) {
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.025, 6, 12), shellM);
    t.position.set((R() - 0.5) * 10, 0.02, 4 - R() * 10);
    t.rotation.x = -Math.PI / 2 + (R() - 0.5) * 0.5;
    t.castShadow = true;
    root.add(t);
  }
  // the sign post: "BODÉLÉ / CHAD"
  box(0.1, 2.2, 0.1, paint('wood', { seed: 4 }), root, SIGN.x, 1.1, SIGN.z);
  const sign = new Board(root, 1.2, 0.5, { bg: '#f2d27a', fg: '#1b1410', sub: 'CHAD', font: 100 }, 'BODÉLÉ');
  sign.mesh.position.set(SIGN.x, 1.85, SIGN.z + 0.06);
  sign.mesh.rotation.y = -0.25;
  // a wind sock on a pole, streaming towards the camera (the wind runs down the funnel)
  box(0.06, 3, 0.06, flat('#ddd'), root, -2.6, 1.5, -1.5);
  const sock = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.9, 12, 1, true), new THREE.MeshStandardMaterial({ map: canvasTexture(64, 64, (c) => { for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#fff' : '#e8452c'; c.fillRect(0, i * 16, 64, 16); } }), side: THREE.DoubleSide }));
  sock.rotation.x = -Math.PI / 2;
  sock.position.set(-2.6, 2.85, -1.0);
  root.add(sock);
  // the host's tally board on an easel leg (he points at it)
  const counter = new Board(root, 1.0, 0.62, { bg: '#fff7e2', fg: '#c0392b', sub: 'TONS OF DUST / DAY' }, '0');
  counter.mesh.position.set(-1.25, 1.35, 1.7);
  counter.mesh.rotation.y = 0.3;
  box(0.06, 1.1, 0.06, paint('wood', { seed: 6 }), root, -1.25, 0.55, 1.66);
  // a sun disc low in the sky for the end wide
  const sun = new THREE.Mesh(new THREE.CircleGeometry(9, 40), new THREE.MeshBasicMaterial({ color: '#fff1c0', fog: false }));
  sun.position.set(-30, 26, -180);
  root.add(sun);
  // the old lake: water that fills the flat in the flashback and the what-if
  const lake = new THREE.Mesh(
    new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: '#2f8fc0', roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.85 }),
  );
  lake.position.y = -1;
  root.add(lake);
  // the wind arrows between the ranges: fat red arrows that thicken in the gap
  const arrows: THREE.Mesh[] = [];
  const arrowShape = new THREE.Shape();
  arrowShape.moveTo(-0.5, 0);
  arrowShape.lineTo(-0.5, 6);
  arrowShape.lineTo(-1.2, 6);
  arrowShape.lineTo(0, 8.5);
  arrowShape.lineTo(1.2, 6);
  arrowShape.lineTo(0.5, 6);
  arrowShape.lineTo(0.5, 0);
  const arrowG = new THREE.ExtrudeGeometry(arrowShape, { depth: 0.3, bevelEnabled: false });
  arrowG.rotateX(Math.PI / 2); // lie flat, point +z (towards the camera)
  for (let i = 0; i < 3; i++) {
    const a = new THREE.Mesh(arrowG, flat('#e8452c', { emissive: '#7a1a0a', emissiveIntensity: 0.4 }));
    a.position.set((i - 1) * 9, 6, -70);
    a.castShadow = true;
    root.add(a);
    arrows.push(a);
  }
  // the magnifying lens over the diatomite (the macro): a ring with the diatoms seen through it
  const lens = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.022, 10, 36), flat('#2a2a2a', { metalness: 0.6, roughness: 0.3 }));
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.155, 36), new THREE.MeshStandardMaterial({ map: diatomTex(), roughness: 0.2, emissive: '#ffffff', emissiveMap: diatomTex(), emissiveIntensity: 0.05 }));
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.22, 10), flat('#7a2a1a'));
  handle.position.set(0, -0.27, 0);
  lens.add(ring, glass, handle);
  lens.rotation.x = -1.1;
  lens.position.set(0.25, 0.12, 3.15);
  root.add(lens);
  // a heap of diatomite powder in the macro
  const heap = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), flat('#fbf7ee', { roughness: 1 }));
  heap.scale.set(1, 0.45, 1);
  heap.position.set(-0.05, 0, 3.05);
  heap.castShadow = heap.receiveShadow = true;
  root.add(heap);

  const dust = new PuffSystem(dustPuffs, '#d9b07a', 3);
  root.add(dust.mesh);

  // ================================================================ FOREST: the Amazon
  const F = new THREE.Group();
  F.position.copy(FOREST);
  root.add(F);
  const fg = new THREE.PlaneGeometry(120, 120);
  planeUVs(fg, 120, 120);
  fg.rotateX(-Math.PI / 2);
  mesh(fg, paint('grass', { seed: 8, tint: '#7a9a6a' }), F, 0, 0.01, 0, false);
  // the river behind, a blue band
  const river = new THREE.Mesh(new THREE.PlaneGeometry(120, 5).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#4a9ab0', roughness: 0.2 }));
  river.position.set(0, 0.03, -4);
  river.receiveShadow = true;
  F.add(river);
  const leaves: THREE.MeshStandardMaterial[] = [];
  const leafCols = ['#2e7d32', '#3f9a3a', '#1f6a3a', '#5aa83a'];
  for (const col of leafCols) leaves.push(flat(col, { flatShading: true }));
  const bark = flat('#5a3a22');
  for (let i = 0; i < 70; i++) {
    const x = (R() - 0.5) * 50;
    const z = -6 - R() * 40 + (i < 14 ? 14 : 0);
    if (Math.abs(x) < 3.5 && z > -8) continue;
    const h = 5 + R() * 9;
    const tr = mesh(new THREE.CylinderGeometry(0.18, 0.3, h, 8), bark, F, x, h / 2, z);
    tr.rotation.z = (R() - 0.5) * 0.1;
    for (let k = 0; k < 4; k++) {
      const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4 + R() * 1.6, 0), leaves[Math.floor(R() * 4)]);
      b.position.set(x + (R() - 0.5) * 2.4, h + (R() - 0.3) * 1.5, z + (R() - 0.5) * 2.4);
      b.scale.y = 0.7;
      b.castShadow = b.receiveShadow = true;
      F.add(b);
    }
  }
  // ferns and big leaves close to the lens (foreground layer)
  for (let i = 0; i < 26; i++) {
    const x = (R() - 0.5) * 9;
    const z = 4.5 - R() * 6;
    if (Math.abs(x - 0.9) < 1.2 && Math.abs(z - 2.2) < 1) continue;
    const l = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.4, 5, 1), leaves[i % 4]);
    l.position.set(x, 0.5, z);
    l.rotation.set((R() - 0.5) * 1.2, R() * 3, (R() - 0.5) * 1.2);
    l.castShadow = true;
    F.add(l);
  }
  // the soil block: a slice of forest floor on a stand, its face showing the layers
  const soilFace = new THREE.MeshStandardMaterial({ map: soilTex(), roughness: 1 });
  const soilSide = flat('#5a3a22');
  const topGrass = paint('grass', { seed: 2 });
  const sb = box(1.6, 1.2, 0.9, [soilSide, soilSide, topGrass, soilSide, soilFace, soilSide], F, SOIL.x - FOREST.x, 0.6, SOIL.z - FOREST.z);
  sb.castShadow = true;
  const pDots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.022, 10, 6), flat('#ffd23a', { emissive: '#ffb000', emissiveIntensity: 0.6 }), 60);
  pDots.frustumCulled = false;
  root.add(pDots);
  // falling dust specks over the forest (white-gold, catch the light)
  const forestDust = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.03, 0), new THREE.MeshBasicMaterial({ color: '#fff0c8' }), 500);
  forestDust.frustumCulled = false;
  root.add(forestDust);
  const rain = new Rain(3000, 4);
  root.add(rain.mesh);

  // ================================================================ STUDY: a lamp-lit room with the map table
  const S = new THREE.Group();
  S.position.copy(STUDY);
  root.add(S);
  const floorG = new THREE.PlaneGeometry(16, 12);
  planeUVs(floorG, 16, 12);
  floorG.rotateX(-Math.PI / 2);
  mesh(floorG, paint('wood', { seed: 11, base: '#8a5a3a' }), S, 0, 0, 0, false);
  const wallM = paint('plaster', { seed: 12, base: '#2f6f73' });
  box(16, 5, 0.2, wallM, S, 0, 2.5, -3.2);
  box(0.2, 5, 12, wallM, S, -6, 2.5, 2.8);
  box(0.2, 5, 12, wallM, S, 6, 2.5, 2.8);
  // the wall's pattern: a dado rail and wainscot
  box(16, 1.1, 0.06, paint('wood', { seed: 13, base: '#6a3a22' }), S, 0, 0.55, -3.07);
  box(16, 0.08, 0.1, flat('#e8c060'), S, 0, 1.12, -3.05);
  // a rug under the desk
  const rug = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 4).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ map: canvasTexture(512, 340, (c) => { c.fillStyle = '#9a2a2a'; c.fillRect(0, 0, 512, 340); c.strokeStyle = '#f0c050'; c.lineWidth = 14; c.strokeRect(24, 24, 464, 292); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#f0c050' : '#1f5a6a'; c.beginPath(); c.moveTo(60 + i * 48, 170); c.lineTo(84 + i * 48, 140); c.lineTo(108 + i * 48, 170); c.lineTo(84 + i * 48, 200); c.fill(); } }), roughness: 1 }),
  );
  rug.position.set(0, 0.01, 0.4);
  rug.receiveShadow = true;
  S.add(rug);
  // the desk
  const deskWood = paint('wood', { seed: 14, base: '#7a4a2a' });
  box(3.3, 0.1, 2.1, deskWood, S, 0, 0.87, 0);
  for (const [x, z] of [[-1.5, -0.9], [1.5, -0.9], [-1.5, 0.9], [1.5, 0.9]]) box(0.12, 0.82, 0.12, deskWood, S, x, 0.41, z);
  const map = new THREE.Mesh(new THREE.PlaneGeometry(MAP_W, MAP_H).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: mapTex(), roughness: 0.75 }));
  map.position.set(0, 0.925, 0);
  map.receiveShadow = true;
  S.add(map);
  // the dust band: a fat tube from Bodélé across the Atlantic to the Amazon, grown along its length
  const mid = mapPt(-25, 8, 0.25);
  const curve = new THREE.CatmullRomCurve3([BODELE.clone().setY(DESK.y + 0.04), mapPt(5, 15, 0.12), mid, mapPt(-48, 0, 0.12), AMAZON.clone().setY(DESK.y + 0.04)]);
  const bandG = new THREE.TubeGeometry(curve, 120, 0.045, 10, false);
  const band = new THREE.Mesh(bandG, flat('#f0c880', { emissive: '#d08a30', emissiveIntensity: 0.5, transparent: true, opacity: 0.95 }));
  band.castShadow = true;
  const bandCount = bandG.index!.count;
  bandG.setDrawRange(0, 0);
  root.add(band);
  // the pin at Bodélé and the glow round the spot
  const pin = new THREE.Group();
  const pinHead = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 10), flat('#e8302a', { emissive: '#600' }));
  pinHead.position.y = 0.16;
  const pinNeedle = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.16, 6), flat('#ccc', { metalness: 0.8 }));
  pinNeedle.position.y = 0.08;
  pin.add(pinHead, pinNeedle);
  pin.position.copy(BODELE);
  pin.traverse((o) => (o.castShadow = true));
  root.add(pin);
  const spotGlow = new THREE.Mesh(new THREE.RingGeometry(0.02, 0.05, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffe060', transparent: true, opacity: 0 }));
  spotGlow.position.copy(BODELE).setY(DESK.y + 0.008);
  root.add(spotGlow);
  const spotTag = new Board(root, 0.36, 0.13, { bg: '#fff7e2', fg: '#c0392b' }, '0.2% OF SAHARA');
  spotTag.mesh.position.copy(BODELE).add(V(0.2, 0.09, 0.02));
  // the satellite on a wire over the map, with its scanning cone
  const sat = new THREE.Group();
  const satBody = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.12), flat('#d8b040', { metalness: 0.7, roughness: 0.3 }));
  const panelTex = canvasTexture(128, 64, (c) => { c.fillStyle = '#1a3a8a'; c.fillRect(0, 0, 128, 64); c.strokeStyle = '#8ab0ff'; c.lineWidth = 2; for (let x = 0; x < 128; x += 16) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 64); c.stroke(); } c.beginPath(); c.moveTo(0, 32); c.lineTo(128, 32); c.stroke(); });
  for (const s of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.12), new THREE.MeshStandardMaterial({ map: panelTex, side: THREE.DoubleSide, metalness: 0.4 }));
    p.position.x = s * 0.26;
    p.rotation.x = -Math.PI / 2;
    sat.add(p);
  }
  sat.add(satBody);
  const satCone = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.9, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#7dffb0', transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false }));
  satCone.position.y = -0.45;
  sat.add(satCone);
  sat.traverse((o) => (o.castShadow = o !== satCone));
  sat.position.copy(mapPt(-30, 5, 1.0));
  root.add(sat);
  const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 3, 4), ink);
  wire.position.set(0, 1.5, 0);
  sat.add(wire);
  // the balance scale on the side table
  const T = new THREE.Group();
  T.position.copy(SCALE);
  root.add(T);
  box(1.6, 0.08, 1.0, deskWood, T, 0, 0.78, 0);
  box(0.1, 0.74, 0.1, deskWood, T, -0.7, 0.37, 0.4);
  box(0.1, 0.74, 0.1, deskWood, T, 0.7, 0.37, 0.4);
  box(0.1, 0.74, 0.1, deskWood, T, -0.7, 0.37, -0.4);
  box(0.1, 0.74, 0.1, deskWood, T, 0.7, 0.37, -0.4);
  const brass = flat('#c89a3a', { metalness: 0.7, roughness: 0.35 });
  mesh(new THREE.CylinderGeometry(0.04, 0.06, 1.0, 12), brass, T, 0, 1.32, 0);
  const beam = new THREE.Group();
  beam.position.set(0, 1.82, 0);
  T.add(beam);
  mesh(new THREE.BoxGeometry(1.4, 0.05, 0.05), brass, beam, 0, 0, 0);
  const panL = new THREE.Group();
  const panR = new THREE.Group();
  for (const [p, x] of [[panL, -0.66], [panR, 0.66]] as [THREE.Group, number][]) {
    p.position.set(x, 0, 0);
    beam.add(p);
    mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.5, 4), ink, p, 0, -0.25, 0);
    mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.03, 24), brass, p, 0, -0.5, 0);
  }
  // the sack: burlap, tied, with its tag
  const sack = new THREE.Group();
  const sackBody = new THREE.Mesh(new THREE.SphereGeometry(0.17, 18, 12), paint('burlap', { seed: 3 }));
  sackBody.scale.set(1, 1.15, 1);
  sackBody.position.y = 0.18;
  const sackNeck = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.14, 10), paint('burlap', { seed: 4 }));
  sackNeck.position.y = 0.38;
  sack.add(sackBody, sackNeck);
  sack.traverse((o) => (o.castShadow = true));
  panL.add(sack);
  const tagSack = new Board(sack, 0.46, 0.3, { bg: '#fff7e2', fg: '#1b1410', sub: '22,000 t PHOSPHORUS' }, '28 MILLION t');
  tagSack.mesh.position.set(0, 0.2, 0.2);
  // the bucket with the rain that washes out
  const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.26, 20, 1, true), flat('#8a9aa8', { metalness: 0.5, side: THREE.DoubleSide }));
  bucket.position.y = -0.36;
  bucket.castShadow = true;
  panR.add(bucket);
  const bucketWater = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.22, 20), flat('#3a8ac0', { roughness: 0.1 }));
  bucketWater.position.y = -0.38;
  panR.add(bucketWater);
  const tagB = new Board(panR, 0.42, 0.22, { bg: '#e8f4fa', fg: '#1b4a6a' }, 'WASHED\nOUT');
  tagB.mesh.position.set(0, -0.36, 0.19);
  // the easel with the pie chart
  const E = new THREE.Group();
  E.position.copy(EASEL);
  root.add(E);
  for (const s of [-1, 1]) {
    const leg = box(0.06, 2.2, 0.06, deskWood, E, s * 0.45, 1.05, 0);
    leg.rotation.z = -s * 0.12;
  }
  box(1.2, 1.2, 0.04, flat('#fff7e2'), E, 0, 1.55, 0.04);
  const pieBase = new THREE.Mesh(new THREE.CircleGeometry(0.42, 48), flat('#d8c8a8'));
  pieBase.position.set(0, 1.58, 0.07);
  E.add(pieBase);
  const pieRing = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.46, 48), ink);
  pieRing.position.set(0, 1.58, 0.072);
  E.add(pieRing);
  const pie = new THREE.Mesh(new THREE.CircleGeometry(0.42, 48, Math.PI / 2, 0.001), flat('#e8a030', { emissive: '#a05010', emissiveIntensity: 0.3 }));
  pie.position.set(0, 1.58, 0.075);
  E.add(pie);
  const pieTitle = new Board(E, 1.1, 0.24, { bg: '#fff7e2', fg: '#1b1410', border: '#fff7e2' }, "AMAZON'S DUST");
  pieTitle.mesh.position.set(0, 2.08, 0.07);
  const pieLab = new Board(E, 0.9, 0.2, { bg: '#fff7e2', fg: '#c0392b', border: '#fff7e2' }, 'FROM BODÉLÉ: ½');
  pieLab.mesh.position.set(0, 1.05, 0.07);
  // the wall signs: BUTTERFLY EFFECT (with a butterfly that flaps) and WHAT IF?
  const bfx = new Board(S, 2.4, 0.8, { bg: '#f2d27a', fg: '#1b1410' }, 'BUTTERFLY\nEFFECT');
  bfx.mesh.position.set(-1.6, 2.6, -3.08);
  const wif = new Board(S, 1.8, 0.8, { bg: '#e8452c', fg: '#fff7e2' }, 'WHAT IF?');
  wif.mesh.position.set(1.4, 3.0, -3.08);
  const butterfly = new THREE.Group();
  const wingTex = canvasTexture(128, 128, (c) => {
    c.fillStyle = '#ff8a1a';
    c.beginPath();
    c.ellipse(64, 50, 56, 44, 0, 0, 7);
    c.fill();
    c.beginPath();
    c.ellipse(64, 100, 36, 26, 0, 0, 7);
    c.fill();
    c.strokeStyle = '#1b1410';
    c.lineWidth = 8;
    c.stroke();
    c.fillStyle = '#1b1410';
    c.beginPath();
    c.arc(80, 40, 10, 0, 7);
    c.fill();
  });
  const wings: THREE.Mesh[] = [];
  for (const s of [-1, 1]) {
    const g = new THREE.PlaneGeometry(0.3, 0.3);
    g.translate(0.15, 0, 0);
    const w = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: wingTex, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }));
    w.scale.x = s;
    butterfly.add(w);
    wings.push(w);
  }
  butterfly.add(new THREE.Mesh(new THREE.CapsuleGeometry(0.02, 0.2, 4, 8), ink));
  butterfly.position.copy(STUDY).add(V(-0.3, 2.9, -2.9));
  root.add(butterfly);
  // the calendar card and the dust jar (Sahel rain: next year's jar is smaller)
  const calendar = new Board(S, 0.9, 1.1, { bg: '#fffdf4', fg: '#1b4a6a', sub: 'SAHEL' }, 'WET\nYEAR');
  calendar.mesh.position.set(0.15, 1.55, -0.85);
  calendar.mesh.rotation.x = -0.15;
  box(0.06, 0.62, 0.06, deskWood, S, 0.15, 1.2, -0.9);
  const jarGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.42, 20, 1, true), new THREE.MeshStandardMaterial({ color: '#cfe8f0', transparent: true, opacity: 0.35, roughness: 0.05, side: THREE.DoubleSide }));
  jarGlass.position.set(-0.45, 1.13, -0.6);
  S.add(jarGlass);
  const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.4, 20).translate(0, 0.2, 0), flat('#d9b07a', { roughness: 1 }));
  jar.position.set(-0.45, 0.92, -0.6);
  S.add(jar);
  // the desk lamp: brass arm, a glowing shade, a warm pool on the map
  mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.8, 8), brass, S, -1.35, 1.32, -0.75);
  const lampGlass = new THREE.MeshStandardMaterial({ color: '#2a6a3a', emissive: '#ffcf80', emissiveIntensity: 2 });
  const shade = mesh(new THREE.ConeGeometry(0.2, 0.22, 20, 1, true), lampGlass, S, -1.35, 1.72, -0.75);
  shade.castShadow = false;
  const lampLight = new THREE.PointLight('#ffc27a', 6, 9, 2);
  lampLight.position.set(-1.2, 1.65, -0.55);
  S.add(lampLight);
  // shelves of books on the back wall (detail and colour)
  for (let row = 0; row < 2; row++) {
    box(3.0, 0.06, 0.3, deskWood, S, 4.3, 1.6 + row * 0.8, -3.0);
    let x = 2.9;
    while (x < 5.5) {
      const w = 0.07 + R() * 0.08;
      const h = 0.45 + R() * 0.25;
      box(w, h, 0.22, flat(['#c0392b', '#2a6aa0', '#e8b030', '#3a8a4a', '#6a3a8a'][Math.floor(R() * 5)]), S, x, 1.63 + row * 0.8 + h / 2, -3.0);
      x += w + 0.01;
    }
  }

  return { lake, dust, forestDust, rain, pDots, band, bandCount, pin, spotGlow, spotTag, sat, satCone, beam, panL, panR, sack, bucketWater, pie, pieK: 0, arrows, counter, tagSack, calendar, jar, wings, butterfly, lens, leaves, lampLight, lampGlass, sun };
}

/** the slice of the pie, k of the whole (0..1), from 12 o'clock clockwise */
export function setPie(w: World, k: number) {
  if (Math.abs(k - w.pieK) < 0.003) return;
  w.pieK = k;
  w.pie.geometry.dispose();
  w.pie.geometry = new THREE.CircleGeometry(0.42, 48, Math.PI / 2 - Math.max(0.001, k) * Math.PI * 2, Math.max(0.001, k) * Math.PI * 2);
}
