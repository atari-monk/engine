import { vector2D } from "../math/vector2d";
import { line2D } from "../math/line2d";
import { Rect } from "../math/rect";
import { renderCross } from "../render/cross";
import { Stroked } from "./types/styles";
import { GameObject } from "./types/game-object";
import { cross, Cross } from "../math/cross";

export interface CrossObject extends GameObject {
  rect: Rect;
  cross: Cross;
  style: Stroked;
}

export function createCrossObject(
  rect: Rect = {
    center: vector2D(0, 0),
    size: vector2D(50, 50),
  },
  style: Stroked = { lineWidth: 1, color: "yellow" },
  enabled = true,
): CrossObject {
  const { center, size } = rect;
  const crossData = cross(
    line2D(vector2D(center.x, -size.y / 2), vector2D(center.x, size.y / 2)),
    line2D(vector2D(-size.x / 2, center.y), vector2D(size.x / 2, center.y)),
  );

  return {
    rect,
    cross: crossData,
    style,
    enabled,
  };
}

export function renderCrossObject(
  ctx: CanvasRenderingContext2D,
  object: CrossObject,
): void {
  if (object.enabled === false) return;

  const { style, cross } = object;

  renderCross(ctx, cross, style);
}
