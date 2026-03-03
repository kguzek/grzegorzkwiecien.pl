import { z } from "zod";

import { paintingSchema } from "@/schemas/painting-schema";
import { FetchFilters } from "@/types/backend";

import { fetchData } from "./fetch-data";
import { getImageUrl } from "./get-image-url";

export const getPaintings = async ({
  imageWidth = 700,
  ...options
}: {
  filters: FetchFilters;
  imageWidth?: number;
}) => {
  const paintings = await fetchData({
    endpoint: "Paintings",
    fields: ["*", "category.*", "material.*", "paints.Paints_id.*"],
    schema: z.array(paintingSchema),
    ...options,
  });
  const paintingsWithUrl = paintings.map((painting) => ({
    ...painting,
    imageUrl: getImageUrl(painting.image, imageWidth),
  }));
  return paintingsWithUrl;
};
