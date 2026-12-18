// King Von short · the final cut: the clean render (3D scene, overlays, flash; no captions) + word-by-word captions + the mix.
// Needs public/kv_clean.mp4 and public/kv_mix_en.wav. Captions are a layer over the same frames, so another language is a new track, not a new 3D render.
import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, staticFile } from "remotion";
import { Captions } from "./KingVon";

export const Final: React.FC = () => (
  <AbsoluteFill>
    <OffthreadVideo src={staticFile("kv_clean.mp4")} />
    <Captions />
    <Audio src={staticFile("kv_mix_en.wav")} />
  </AbsoluteFill>
);
