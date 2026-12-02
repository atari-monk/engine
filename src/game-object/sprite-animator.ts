import { SpriteAnimation } from "../image-loader";
import { Vector2D } from "../math/vector2d";
import { GameObject } from "./types/game-object";

export interface SpriteAnimator extends GameObject {
  animation: SpriteAnimation;
  currentFrame: number;
  elapsedTime: number;
  playing: boolean;
  finished: boolean;
}

export function createSpriteAnimator(
  animation: SpriteAnimation,
  playing: boolean = true,
  enabled = true,
): SpriteAnimator {
  return {
    animation,
    currentFrame: 0,
    elapsedTime: 0,
    playing,
    finished: false,
    enabled,
  };
}

export function playSpriteAnimation(object: SpriteAnimator): void {
  if (object.finished && !object.animation.loop) {
    object.currentFrame = 0;
    object.elapsedTime = 0;
    object.finished = false;
  }

  object.playing = true;
}

export function pauseSpriteAnimation(object: SpriteAnimator): void {
  object.playing = false;
}

export function resetSpriteAnimation(object: SpriteAnimator): void {
  object.currentFrame = 0;
  object.elapsedTime = 0;
  object.finished = false;
}

export function updateSpriteAnimation(
  object: SpriteAnimator,
  deltaTime: number,
): void {
  if (object.enabled === false) return;

  if (!object.playing || object.finished) {
    return;
  }

  object.elapsedTime += deltaTime * 1000;

  while (object.elapsedTime >= object.animation.frameDuration) {
    object.elapsedTime -= object.animation.frameDuration;

    object.currentFrame += 1;

    if (object.currentFrame >= object.animation.frameCount) {
      if (object.animation.loop) {
        object.currentFrame = 0;
      } else {
        object.currentFrame = object.animation.frameCount - 1;
        object.finished = true;
        object.playing = false;
        object.elapsedTime = 0;
        return;
      }
    }
  }
}

export function getCurrentSpriteFrame(object: SpriteAnimator) {
  return object.animation.frames[object.currentFrame];
}

export function renderSpriteAnimation(
  ctx: CanvasRenderingContext2D,
  object: SpriteAnimator,
  position: Vector2D,
  size: Vector2D,
  rotation: number = 0,
  flipX: boolean = false,
): void {
  if (object.enabled === false) return;

  const frame = getCurrentSpriteFrame(object);

  if (!frame) {
    return;
  }

  ctx.save();

  ctx.translate(position.x, position.y);
  ctx.rotate(rotation);
  ctx.scale(flipX ? -1 : 1, -1);

  ctx.drawImage(frame.image, -size.x / 2, -size.y / 2, size.x, size.y);

  ctx.restore();
}
