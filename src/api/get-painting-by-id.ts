import { PAINTING_QUERY_FIELDS } from "@/constants";
import { paintingSchema } from "@/schemas/painting-schema";

import type { FetchOptions } from "./fetch-data";
import { fetchData } from "./fetch-data";

export const getPaintingById = ({
  id,
  ...options
}: FetchOptions & {
  id: string | number;
}) =>
  fetchData({
    endpoint: `Paintings/${id}`,
    fields: [...PAINTING_QUERY_FIELDS],
    schema: paintingSchema,
    ...options,
  });
