- in game helper function:

```ts
import { type GameLoop, create, start } from "atari-monk-engine";

interface GameState {
  ctx: CanvasRenderingContext2D;
  canvas: HTMLCanvasElement;
  dt: number;
  //game object states
}

export function startGameLoop(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
): void {
  const state = createGame(canvas, ctx);

  const loop = create(
    (dt: number): void => {
      state.dt = dt;
      updateGame(state);
    },
    (): void => {
      renderGame(state);
    },
  );

  start(loop);
}
```
