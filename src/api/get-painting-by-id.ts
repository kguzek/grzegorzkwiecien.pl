import { PAINTING_QUERY_FIELDS } from "@/constants";
import { paintingSchema } from "@/schemas/painting-schema";
import { Locale } from "@/types";

import { fetchData } from "./fetch-data";

export const getPaintingById = ({
  id,
  ...options
}: {
  id: string | number;
  locale: Locale;
}) =>
  fetchData({
    endpoint: `Paintings/${id}`,
    fields: PAINTING_QUERY_FIELDS,
    schema: paintingSchema,
    ...options,
  });
