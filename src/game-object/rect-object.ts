import { Vector2D, vector2D } from "../math/vector2d";
import { Rect, rect } from "../math/rect";
import { Style } from "./types/styles";
import { renderRect } from "../render/rect";
import { GameObject } from "./types/game-object";

export interface RectObject extends GameObject {
  rect: Rect;
  style?: Style;
}

export function createRectObject(
  center: Vector2D = vector2D(0, 0),
  size: Vector2D = vector2D(100, 100),
  style?: Style,
  enabled = true,
): RectObject {
  return {
    rect: rect(center, size),
    style,
    enabled,
  };
}

export function renderRectObject(
  ctx: CanvasRenderingContext2D,
  object: RectObject,
): void {
  if (object.enabled === false) return;

  const { rect, style } = object;

  renderRect(ctx, rect, style);
}
