import type { Painting } from "./backend";

export type { Painting };
export type { Locale } from "./i18n";

export interface PaintingWithUrl extends Painting {
  imageUrl: string;
}
