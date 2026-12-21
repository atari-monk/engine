```ts
import { createCross, renderCross } from "atari-monk-engine";
import { vector2D } from "atari-monk-engine";

const cross = createCross();

renderCross(ctx, cross);

const customCross = createCross(
  { point: vector2D(100, 100), size: vector2D(80, 80) },
  { lineWidth: 2, color: "red" },
);
renderCross(ctx, customCross);
```
