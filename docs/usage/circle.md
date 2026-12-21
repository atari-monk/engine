```ts
import {
  createCircleObject,
  renderCircleObject,
} from "./game-object/circle-object";
import { vector2D } from "./math/vector2d";

const circle = createCircleObject(
  vector2D(100, 100),
  25,
  { color: "red" },
  { color: "black", lineWidth: 2 },
);

renderCircleObject(ctx, circle);
```
