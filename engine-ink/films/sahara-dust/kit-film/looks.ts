// The starter's light: one Look per place and time of day (YOURS: a Look for each of your places), the film-wide
// grade trim, and the image-based light. A new place's Look is usually a spread of another: { ...NIGHT, fog: '#...' }.
// DAY is the one this kit doesn't ship elsewhere (films/mill is all night and lamp-lit rooms); NIGHT and ROOM are
// mill's EXT and INT_LIT in these fields.
import * as THREE from 'three';
import { Grade } from '../../engine/core';
import { MOON_DIR, SUN_DIR } from './world';

export type Mode = 'day' | 'night';
/** The image-based light: one per kind of light (skyLight below). 'warm' is for lamp-lit rooms. */
export type EnvKind = Mode | 'warm';

/** The sky dome (engine/sky.ts's uniforms). By day: a blue gradient and white clouds, stars, moon and bands at 0. At night:
 *  royal blue, stars, the moon's disc (placed by uMoonDir, set once in the constructor), thin pale bands near it.
 *  `bottom` is below the horizon: match it to the fog so the ground's far edge melts into the sky. sky.ts also has
 *  uRanges (far mountains with the worked example's castle drawn in at one bearing): left at 0 here. */
export interface SkyLook { top: string; horizon: string; bottom: string; clouds: number; cloudCol: string; stars: number; moon: number; bands: number }
export interface Look {
  hemiSky: string; hemiGround: string; hemi: number; // the fill: a hemisphere light, one colour from above, one from below
  envKind: EnvKind; env: number; // the image-based light (skyLight below) and its strength: soft fill and gloss
  key: number; keyColor: string; keyDir: THREE.Vector3; // the sun or the moon: the one light that casts shadows
  fog: string; fogDensity: number; clear: string; // clear: behind everything, where nothing is drawn
  tint: [number, number, number]; // the cast are unlit cartoons: this multiplies them so they sit in the place's light
  ink: number; bloom: number; bloomThreshold: number; // the set's ink lines (0 to 1); bloom on what's over the threshold
  grade: Partial<Grade>; // core.ts: exposure, lift (the black floor), liftTint, gain, sat, warm, contrast, gamma
  shadow: [number, number, number]; // the key's shadow box: centre x, z and half size in metres (keep it tight: sharper)
  sky: SkyLook;
  lamp: number; // the set's practical lights (the lamp post, the window): 0 off, 1 on
}
/** The Bodélé flat at midday: a hard warm sun, a pale hot sky, dust haze (the reference's warm/cool contrast: gold ground, teal sky). */
export const DESERT: Look = {
  hemiSky: '#bfe0ee', hemiGround: '#b0804a', hemi: 1.0, envKind: 'day', env: 0.8,
  key: 3.0, keyColor: '#ffe2b0', keyDir: SUN_DIR,
  fog: '#e8c89a', fogDensity: 0.008, clear: '#e8c89a', tint: [1.02, 0.98, 0.92],
  ink: 0.85, bloom: 0.2, bloomThreshold: 1.15,
  grade: { exposure: 0.95, lift: 0.06, gain: 1.0, sat: 1.25, contrast: 1.08, warm: 0.02 },
  shadow: [0, 0, 14],
  sky: { top: '#2a8ac8', horizon: '#f2d6a8', bottom: '#e8c89a', clouds: 0.15, cloudCol: '#fff6e8', stars: 0, moon: 0, bands: 0 },
  lamp: 0,
};
/** the wide over the ranges: the same sun, the shadow box opened up */
export const AERIAL: Look = { ...DESERT, shadow: [0, -50, 80], fogDensity: 0.004 };
/** thousands of years ago: the same place under water, cooler and bluer */
export const FLASH: Look = {
  ...DESERT,
  hemiSky: '#a8d8f0', hemiGround: '#3a7a9a', keyColor: '#f0f6ff', fog: '#9ad0e8', clear: '#9ad0e8', tint: [0.9, 0.98, 1.06],
  grade: { exposure: 0.95, lift: 0.07, gain: 1.0, sat: 1.2, contrast: 1.05, warm: -0.03 },
  sky: { top: '#1f7ac0', horizon: '#bfe6f6', bottom: '#9ad0e8', clouds: 0.45, cloudCol: '#ffffff', stars: 0, moon: 0, bands: 0 },
};
/** the Amazon: wet green, soft high sun through haze */
export const FOREST: Look = {
  hemiSky: '#cfeedd', hemiGround: '#2a4a20', hemi: 1.05, envKind: 'day', env: 0.8,
  key: 2.4, keyColor: '#fff0c8', keyDir: SUN_DIR,
  fog: '#9ec8a8', fogDensity: 0.03, clear: '#9ec8a8', tint: [0.96, 1.02, 0.94],
  ink: 0.85, bloom: 0.3, bloomThreshold: 1.0,
  grade: { exposure: 0.95, lift: 0.06, gain: 1.0, sat: 1.25, contrast: 1.06 },
  shadow: [300, 0, 12],
  sky: { top: '#3a9ad0', horizon: '#d8f0e0', bottom: '#9ec8a8', clouds: 0.5, cloudCol: '#ffffff', stars: 0, moon: 0, bands: 0 },
  lamp: 0,
};
/** the forest in the what-if: greys out */
export const FOREST_DRY: Look = { ...FOREST, fog: '#b8b8a0', clear: '#b8b8a0', grade: { ...FOREST.grade, sat: 0.55, warm: 0.03 } };
/** the study: a lamp-lit room by day (the reference's warm interior, teal walls against gold light) */
export const STUDYL: Look = {
  hemiSky: '#ffe0bc', hemiGround: '#3a2418', hemi: 0.75, envKind: 'warm', env: 0.55,
  key: 1.2, keyColor: '#fff0d8', keyDir: SUN_DIR,
  fog: '#3a2a22', fogDensity: 0.01, clear: '#3a2a22', tint: [1.04, 0.97, 0.9],
  ink: 0.9, bloom: 0.3, bloomThreshold: 1.05,
  grade: { exposure: 1.0, lift: 0.08, gain: 0.95, sat: 1.15, contrast: 1.0, liftTint: [1.02, 0.86, 1.02] },
  shadow: [600, 0, 6],
  sky: { top: '#2a3a4a', horizon: '#5a4a3a', bottom: '#3a2a22', clouds: 0, cloudCol: '#ffffff', stars: 0, moon: 0, bands: 0 },
  lamp: 1,
};
/** the loop's end: the flat at golden hour */
export const GOLDEN: Look = {
  ...DESERT,
  key: 2.6, keyColor: '#ffb870', fog: '#f0a868', clear: '#f0a868', tint: [1.06, 0.92, 0.82],
  grade: { exposure: 0.95, lift: 0.06, gain: 1.0, sat: 1.3, contrast: 1.08, warm: 0.05 },
  sky: { top: '#3a5a9a', horizon: '#ffb070', bottom: '#f0a868', clouds: 0.3, cloudCol: '#ffd8b0', stars: 0, moon: 0, bands: 0 },
};
export const LOOKS: Record<Mode, Look> = { day: DESERT, night: DESERT };

/** the film-wide trim (measured on full renders later) */
export const TRIM: Record<Mode, Partial<Grade>> = {
  day: { exposure: 1, gamma: 1, lift: 1, contrast: 1, sat: 1 },
  night: { exposure: 1, gamma: 1, lift: 1, contrast: 1, sat: 1 },
};

/** The image-based light (soft fill and gloss on every surface): a gradient sky with a glow where the sun or the moon
 *  is, blurred into an environment map, one per kind of light. Look.envKind picks one, Look.env sets its strength.
 *  'warm' (mill's, for ROOM): an orange dome with lantern glows overhead and to either side. */
export function skyLight(renderer: THREE.WebGLRenderer) {
  const env = (top: string, horizon: string, ground: string, glows: [THREE.Vector3, string, number, number][]) => {
    const s = new THREE.Scene();
    const dome = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: { uTop: { value: new THREE.Color(top) }, uHor: { value: new THREE.Color(horizon) }, uGround: { value: new THREE.Color(ground) } },
      vertexShader: /* glsl */ `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `uniform vec3 uTop, uHor, uGround; varying vec3 vDir;
        void main(){ float y = normalize(vDir).y;
          vec3 c = y > 0.0 ? mix(uHor, uTop, pow(y, 0.55)) : mix(uHor, uGround, smoothstep(0.0, 0.12, -y));
          gl_FragColor = vec4(c, 1.0); }`,
    });
    s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 48, 24), dome));
    for (const [dir, color, size, i] of glows) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(size, 16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(i) }));
      m.position.copy(dir).setLength(40);
      s.add(m);
    }
    const pm = new THREE.PMREMGenerator(renderer);
    const tex = pm.fromScene(s, 0.02).texture;
    pm.dispose();
    return tex;
  };
  return {
    day: env('#4a9ad8', '#e2f0f8', '#6a7458', [[SUN_DIR, '#fff2d8', 4, 3.0]]),
    night: env('#16204a', '#3a4880', '#1a1a2a', [[MOON_DIR, '#dfe6ff', 2.5, 3.0], [new THREE.Vector3(1, 0.1, 0.4), '#ffc27a', 2.0, 1.4]]),
    warm: env('#3a2418', '#7a4a28', '#20140e', [[new THREE.Vector3(0, 0.6, 0), '#ffb066', 6, 3.0], [new THREE.Vector3(1, 0.3, 0.3), '#ffc27a', 4, 2.0], [new THREE.Vector3(-1, 0.3, -0.4), '#ffb066', 4, 2.0]]),
  };
}
