```ts
import { vector2D } from "./src/math/vector2d";
import { line2D } from "./src/math/line2d";

const p1 = vector2D(4, 6);
const p2 = vector2D(2, 3);

const l = line2D(p1, p2);

drawLine(ctx, l);
```
