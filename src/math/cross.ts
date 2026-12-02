import { Line2D } from "./line2d";

export interface Cross {
  l1: Line2D;
  l2: Line2D;
}

export function cross(l1: Line2D, l2: Line2D): Cross {
  return { l1, l2 };
}
