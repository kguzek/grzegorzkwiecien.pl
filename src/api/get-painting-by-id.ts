import { paintingSchema } from "@/schemas/painting-schema";

import { fetchData } from "./fetch-data";

export const getPaintingById = (id: string | number) =>
  fetchData({
    endpoint: `Paintings/${id}`,
    fields: ["*", "category.*", "material.*", "paints.Paints_id.*"],
    schema: paintingSchema,
  });
