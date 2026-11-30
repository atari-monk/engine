# [image-loader](code/image-loader.md)

- [task](#task)
- [srs](#srs)
- [export](#export)
- [usage](#usage)

## task

- [] use only browser typescript
- [] resource loader to prepare data for sprite animation
- [] loads images to produce sprite data
- [] images are in src/assets/player
- [] 4 pngs for walking
- [] return data that can be used by any module
- [] use only structs and functions (function keyword)
- [] take image paths as parameter

## srs

- content

## export

`src/index.ts`

```ts
export type { SpriteFrame, SpriteAnimation } from "./image-loader";

export {
  loadImage,
  createSpriteFrame,
  loadSpriteAnimation,
} from "./image-loader";
```

## usage

```ts
import {
  loadImage,
  createSpriteFrame,
  loadSpriteAnimation,
} from "./image-loader";

// Load a single image
const image = await loadImage("/images/player.png");

// Create a sprite frame from an image
const frame = createSpriteFrame(image);

// Load a sprite animation
const animation = await loadSpriteAnimation(
  ["/images/player-1.png", "/images/player-2.png", "/images/player-3.png"],
  100, // Frame duration in milliseconds
);

// Use the animation
console.log(animation.frames);
console.log(animation.frameCount);
console.log(animation.frameDuration);
console.log(animation.loop);
```

---

[top](#image-loader)
