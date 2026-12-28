import { KeyboardInput } from "../keyboard-input";
import { Vector2D, vector2D } from "../math/vector2d";
import { GameObject } from "./types/game-object";

export interface PlayerObject extends GameObject {
  position: Vector2D;
  rotation: number;
  flipX: boolean;
  walking: boolean;
  velocity: Vector2D;
  size: Vector2D;
  speed: number;
}

export function createPlayerObject(
  position: Vector2D = vector2D(0, 0),
  size: Vector2D = vector2D(25, 12),
  speed = 100,
  enabled = true,
): PlayerObject {
  return {
    position,
    rotation: 0,
    flipX: false,
    walking: false,
    velocity: vector2D(0, 0),
    size,
    speed,
    enabled,
  };
}

export function updatePlayerObject(
  object: PlayerObject,
  keyboard: KeyboardInput,
  deltaTime: number,
): void {
  if (object.enabled === false) return;

  const direction = vector2D(0, 0);

  if (keyboard.isPressed("ArrowLeft") || keyboard.isPressed("KeyA")) {
    direction.x -= 1;
  }

  if (keyboard.isPressed("ArrowRight") || keyboard.isPressed("KeyD")) {
    direction.x += 1;
  }

  if (keyboard.isPressed("ArrowUp") || keyboard.isPressed("KeyW")) {
    direction.y += 1;
  }

  if (keyboard.isPressed("ArrowDown") || keyboard.isPressed("KeyS")) {
    direction.y -= 1;
  }

  const length = Math.hypot(direction.x, direction.y);

  object.walking = length > 0;

  if (object.walking) {
    direction.x /= length;
    direction.y /= length;

    object.rotation = Math.atan2(-direction.x, direction.y);

    if (direction.x !== 0) {
      object.flipX = direction.x < 0;
    }
  }

  const controlPressed =
    keyboard.isPressed("ControlLeft") || keyboard.isPressed("ControlRight");

  const speed = controlPressed && object.walking ? 5 : object.speed;

  object.velocity.x = direction.x * speed;
  object.velocity.y = direction.y * speed;

  object.position.x += object.velocity.x * deltaTime;
  object.position.y += object.velocity.y * deltaTime;
}
