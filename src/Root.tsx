import React from "react";
import { Composition } from "remotion";
import { SceneA } from "./SceneA";
import { SceneB } from "./SceneB";
import { SceneC, SceneE } from "./SceneC";
import { SceneD } from "./SceneD";

const common = { width: 1080, height: 1920, fps: 30, durationInFrames: 150 };

export const Root: React.FC = () => (
  <>
    <Composition id="SceneA" component={SceneA} {...common} />
    <Composition id="SceneB" component={SceneB} {...common} />
    <Composition id="SceneC" component={SceneC} {...common} />
    <Composition id="SceneE" component={SceneE} {...common} />
    <Composition id="SceneD" component={SceneD} {...common} />
  </>
);
