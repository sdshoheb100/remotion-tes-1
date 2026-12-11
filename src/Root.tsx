import React from "react";
import { Composition } from "remotion";
import { SceneA } from "./SceneA";
import { SceneB } from "./SceneB";

const common = { width: 1080, height: 1920, fps: 30, durationInFrames: 150 };

export const Root: React.FC = () => (
  <>
    <Composition id="SceneA" component={SceneA} {...common} />
    <Composition id="SceneB" component={SceneB} {...common} />
  </>
);
