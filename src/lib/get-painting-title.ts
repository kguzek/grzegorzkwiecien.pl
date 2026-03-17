import { Painting } from "@/types";

export const getPaintingTitle = (painting: Painting) =>
  painting.description || `#${painting.id}`;
