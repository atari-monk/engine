import { Vector2D, vector2D } from "../math/vector2d";
import { line2D } from "../math/line2d";
import { Rect } from "../math/rect";
import { renderCross } from "../render/cross";
import { Stroked } from "./types/styles";
import { GameObject } from "./types/game-object";
import { cross, Cross } from "../math/cross";
import { PlayerObject } from "./player";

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
  return {
    rect,
    cross: createCrossFromRect(rect),
    style,
    enabled,
  };
}

function createCrossFromRect(rect: Rect): Cross {
  const { center, size } = rect;

  return cross(
    // Vertical line
    line2D(
      vector2D(center.x, center.y - size.y / 2),
      vector2D(center.x, center.y + size.y / 2),
    ),

    // Horizontal line
    line2D(
      vector2D(center.x - size.x / 2, center.y),
      vector2D(center.x + size.x / 2, center.y),
    ),
  );
}

export function updatePlayerCrossObject(
  object: CrossObject,
  player: PlayerObject,
  offset: Vector2D,
): void {
  if (object.enabled === false) return;

  const offsetX = player.flipX ? offset.x : offset.x * -1;
  object.rect.center.x = player.position.x + offsetX;
  object.rect.center.y = player.position.y + offset.y;

  object.cross = createCrossFromRect(object.rect);
}

export function renderCrossObject(
  ctx: CanvasRenderingContext2D,
  object: CrossObject,
): void {
  if (object.enabled === false) return;

  const { style, cross } = object;

  renderCross(ctx, cross, style);
}
