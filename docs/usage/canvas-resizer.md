- ensure the canvas is sized to its container using CSS:

```css
.canvas-container {
  width: 100%;
  height: 100%;
}

canvas {
  width: 100%;
  height: 100%;
  display: block;
}
```

- use canvas-resizer:

```ts
import { type CanvasDimensions, observeCanvas } from "atari-monk-engine";

observeCanvas(canvas, (dimensions: CanvasDimensions) => {
  console.log("Canvas resized:", dimensions);
});
```

- result:
- canvas fills its container
- drawing buffer adjusts to the displayed size and pixel ratio
- resizing the container automatically triggers the callback
