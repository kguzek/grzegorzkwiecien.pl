import { z } from "zod";

import { modelSchema } from "@/schemas/model-schema";

import { fetchData } from "./fetch-data";

export const getPaintingIds = () =>
  fetchData({
    endpoint: "Paintings",
    fields: ["id"],
    schema: z.array(modelSchema),
  });
