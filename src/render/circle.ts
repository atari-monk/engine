import { Circle } from "../math/circle";
import { Style } from "../game-object/types/styles";

export function renderCircle(
  ctx: CanvasRenderingContext2D,
  circle: Circle,
  style: Style = {},
): void {
  const { center, radius } = circle;
  const { filled, stroked } = style;

  ctx.beginPath();
  ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);

  if (filled) {
    ctx.fillStyle = filled.color;
    ctx.fill();
  }

  if (stroked) {
    ctx.lineWidth = stroked.lineWidth;
    ctx.strokeStyle = stroked.color;
    ctx.stroke();
  }
}
