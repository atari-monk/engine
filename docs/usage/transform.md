```ts
import { applyCartesianTransform } from "./src/transform";

const canvas = document.createElement("canvas");
canvas.width = 800;
canvas.height = 600;
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d")!;

// Set up a Cartesian coordinate system where the world is 100x100 units,
// centered on the canvas, with the Y-axis pointing up.
applyCartesianTransform(ctx, 100, 100);

// Draw in world coordinates: a red square from (-10, -10) to (10, 10)
ctx.fillStyle = "red";
ctx.fillRect(-10, -10, 20, 20);
```
