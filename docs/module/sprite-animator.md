# [sprite-animator](code/sprite-animator.md)

- [task](#task)
- [srs](#srs)
- [export](#export)
- [usage](#usage)

## task

- [] write sprite animator
- [] integrate it with image loader and player but make it separate game object like player is
- [] just using it in the game will provide animation for player (composition)

## srs

- content

## export

`src/index.ts`

```ts
export type { SpriteAnimator } from "./game-object/sprite-animator";

export {
  createSpriteAnimator,
  playSpriteAnimation,
  pauseSpriteAnimation,
  resetSpriteAnimation,
  updateSpriteAnimation,
  getCurrentSpriteFrame,
  renderSpriteAnimation,
} from "./game-object/sprite-animator";
```

## usage

```ts
import {
  createSpriteAnimator,
  updateSpriteAnimation,
  renderSpriteAnimation,
  playSpriteAnimation,
  pauseSpriteAnimation,
  resetSpriteAnimation,
} from "atari-monk-engine";

import { vector2D } from "atari-monk-engine";

// Assume spriteAnimation was created using the image-loader module.
const animator = createSpriteAnimator(spriteAnimation);

// Canvas setup
const canvas = document.querySelector("canvas")!;
const ctx = canvas.getContext("2d")!;

// Sprite transform
const position = vector2D(100, 100);
const size = vector2D(64, 64);

// Game loop
let lastTime = 0;

function gameLoop(timestamp: number) {
  const deltaTime = (timestamp - lastTime) / 1000;
  lastTime = timestamp;

  // Update animation
  updateSpriteAnimation(animator, deltaTime);

  // Render current frame
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  renderSpriteAnimation(ctx, animator, position, size);

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);

// Playback controls
playSpriteAnimation(animator);
pauseSpriteAnimation(animator);
resetSpriteAnimation(animator);
```

---

[top](#sprite-animator)
