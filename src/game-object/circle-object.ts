import { circle, Circle } from "../math/circle";
import { Vector2D, vector2D } from "../math/vector2d";
import { renderCircle } from "../render/circle";
import { GameObject } from "./types/game-object";
import { Style } from "./types/styles";

export interface CircleObject extends GameObject {
  circle: Circle;
  style?: Style;
}

export function createCircleObject(
  center: Vector2D = vector2D(0, 0),
  radius = 10,
  style?: Style,
  enabled = true,
): CircleObject {
  return {
    circle: circle(center, radius),
    style,
    enabled,
  };
}

export function renderCircleObject(
  ctx: CanvasRenderingContext2D,
  object: CircleObject,
): void {
  if (object.enabled === false) return;

  const { circle, style } = object;

  renderCircle(ctx, circle, style);
}
