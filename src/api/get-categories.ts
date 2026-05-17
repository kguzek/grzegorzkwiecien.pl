import { z } from "zod";

import { categorySchema } from "@/schemas/category-schema";

import type { FetchOptions } from "./fetch-data";
import { fetchData } from "./fetch-data";

export const getCategories = (options: FetchOptions) =>
  fetchData({
    endpoint: "Categories",
    fields: ["id", "name"],
    schema: z.array(categorySchema),
    ...options,
  });
