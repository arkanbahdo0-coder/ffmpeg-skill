// King Von short · the compositions Remotion can see.
import React from "react";
import { Composition } from "remotion";
import { KingVon } from "./KingVon";
import { FRAMES, FPS, WIDTH, HEIGHT } from "./layout";

export const Root: React.FC = () => (
  <>
    <Composition id="KingVon" component={KingVon} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ hour: "afternoon" as const, skeleton: false }} />
    <Composition id="KingVonNoCaptions" component={KingVon} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ hour: "afternoon" as const, skeleton: false, captions: false }} />
    <Composition id="KingVonSkeleton" component={KingVon} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ hour: "afternoon" as const, skeleton: true }} />
  </>
);
