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
