import { Painting } from "@/types";

export const getPaintingPaints = (
  painting: Painting,
  defaultPaint: string,
  delimiter = ", ",
): string => {
  console.log(painting.paints);
  return painting.paints.length === 0
    ? defaultPaint
    : painting.paints.map((p) => p.Paints_id.name).join(delimiter);
};
