```ts
import { createKeyboardInput } from "./keyboard-input";

const keyboard = createKeyboardInput();

function update(): void {
  if (keyboard.isPressed("ArrowRight")) {
    console.log("Moving right");
  }

  if (keyboard.isJustPressed("Space")) {
    console.log("Jump");
  }

  if (keyboard.isJustReleased("Space")) {
    console.log("Jump released");
  }

  keyboard.update();
}

// Game loop
function gameLoop(): void {
  update();
  requestAnimationFrame(gameLoop);
}

gameLoop();

// Cleanup when finished
// keyboard.dispose();
```
