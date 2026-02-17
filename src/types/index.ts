import type { Painting } from "./backend";

export type { Painting };

export interface PaintingWithUrl extends Painting {
  imageUrl: string;
}
