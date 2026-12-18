// King Von short · THE CAST: data only (styles and resting faces), built with the kit's character system.
// Rule (references/character_sheet.md): 2-4 big shapes per character, at most ONE mark on the face. Invented drawings, no logos.
import type { Style3 } from "../../kit/character/build";
import type { Layer } from "../../kit/character/paint";
import type { Face } from "../../kit/character/skeleton";

/** skin from the reference photo (mid brown), a touch brighter and warmer for the cartoon */
const SKIN = "#8E5B3D";
const BASE = { stripeA: "#ffffff", stripeB: "#ffffff", bandana: "#000000", dots: "#000000", skin: SKIN, skinShade: [0.82, 0.78, 0.94] as [number, number, number] };
/** iced silver Cuban chain (reference photo) */
const SILVER = "#E4E9F0", DENIM = "#3D63B0", TANK = "#FAF8F2";
/** dread colours from the reference photo: near-black locks, honey-blonde twists */
export const DREAD_DARK = "#1B1411", DREAD_LIGHT = "#D9A864";

/** a gold chain as a V of beads around the neck, with a pendant (front = ang 0) */
const chain = (): Layer[] => {
  const beads: Layer[] = [];
  for (let i = 0; i <= 6; i++) { const u = i / 6, ang = 0.6 * (1 - u), s = 1.03 - 0.25 * u;
    beads.push({ t: "buttons", ang, s0: s, s1: s, n: 1, r: 0.036, color: SILVER }, { t: "buttons", ang: -ang, s0: s, s1: s, n: 1, r: 0.036, color: SILVER }); }
  beads.push({ t: "buttons", ang: 0, s0: 0.72, s1: 0.72, n: 1, r: 0.065, color: SILVER });
  return beads;
};

export interface CastMember { id: string; style: Style3; face: Face }

/** KING VON: white undershirt, jeans, iced silver chain, black dreads with honey-blonde twists (dreads.ts) */
export const VON: CastMember = {
  id: "von",
  style: {
    ...BASE, width: 1.04, hat: null,
    clothes: [{ t: "plain", color: TANK }, { t: "band", s0: -0.1, s1: 0.3, color: DENIM }, ...chain()],
    hair: { color: DREAD_DARK, theta: 0.85, spikes: 8, amp: 0.04 },
  },
  face: { eyes: "moon", lid: 0.5, mouth: "smirk", brows: { ang: -0.1, height: 0 }, eyesY: 0.03, locks: DREAD_DARK },
};

/** the second rapper (Lil Durk, revealed at 17 s): dark hoodie, black jeans, black dreads. Before 17 s only seen from behind. */
export const OTHER: CastMember = {
  id: "other",
  style: {
    ...BASE, width: 1.1, hat: null, skin: "#7A4E36",
    clothes: [{ t: "plain", color: "#2F3140" }, { t: "band", s0: -0.1, s1: 0.28, color: "#23252E" }, { t: "band", s0: 0.3, s1: 0.36, color: "#3B3E50" }],
    hair: { color: "#16110F", theta: 0.85, spikes: 8, amp: 0.04 },
  },
  face: { eyes: "line", mouth: "line", eyesY: 0.03 },
};

/** Lil Durk's face when he turns round (17 s): calm, half-closed eyes */
export const OTHER_FACE: Face = { eyes: "moon", lid: 0.55, mouth: "line", brows: { ang: -0.06, height: 0 }, eyesY: 0.03 };

/** the man from the charge: an anonymous figure (grey hoodie, cap of short hair); no face detail that points to a real person */
export const MAN: CastMember = {
  id: "man",
  style: { ...BASE, skin: "#B9835A", width: 1.06, hat: null,
    clothes: [{ t: "plain", color: "#8E95A3" }, { t: "band", s0: -0.1, s1: 0.28, color: "#3A4660" }, { t: "band", s0: 0.95, s1: 1.02, color: "#7A8090" }],
    hair: { color: "#2A1E18", theta: 0.7, spikes: 0, amp: 0.02 } },
  face: { eyes: "O", mouth: "line", eyesY: 0.03 },
};
export const MAN_HURT: Face = { eyes: "line", mouth: "o", mouthOpen: 0.8, brows: { ang: 0.35, height: 0.06 }, eyesY: 0.03 };

/** the judge: black robe, white collar, grey hair */
export const JUDGE: CastMember = {
  id: "judge",
  style: { ...BASE, skin: "#F1CDA8", width: 1.16, hat: null,
    clothes: [{ t: "plain", color: "#1E1E26" }, { t: "panel", s0: 0.86, s1: 1.06, a: 0.32, color: "#F6F3EC" }],
    hair: { color: "#C9CCD2", theta: 0.62, spikes: 6, amp: 0.03 } },
  face: { eyes: "moon", lid: 0.45, mouth: "line", brows: { ang: -0.18, height: 0.02 }, eyesY: 0.04 },
};

/** the hotdog vendor behind the counter (a generic extra): white shirt, red apron */
export const VENDOR: CastMember = {
  id: "vendor",
  style: { ...BASE, skin: "#C68E62", width: 1.1, hat: null,
    clothes: [{ t: "plain", color: "#F4F1EA" }, { t: "band", s0: -0.1, s1: 0.75, color: "#C8322B" }],
    hair: { color: "#3A2A20", theta: 0.6, spikes: 0, amp: 0.02 } },
  face: { eyes: "O", mouth: "line", brows: { ang: 0, height: 0.02 }, eyesY: 0.03 },
};
