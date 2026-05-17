import { Painting } from "@/types";

const DEFAULT_PAINT_NAME = "olej";

export const getPaintingPaints = (
  painting: Painting,
  delimiter = ", ",
): string => {
  console.log(painting.paints);
  return painting.paints.length === 0
    ? DEFAULT_PAINT_NAME
    : painting.paints.map((p) => p.Paints_id.name).join(delimiter);
};
