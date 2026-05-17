import { z } from "zod";

import { categorySchema } from "@/schemas/category-schema";
import type { Locale } from "@/types";

import { fetchData } from "./fetch-data";

export const getCategories = (options: { locale?: Locale } = {}) =>
  fetchData({
    endpoint: "Categories",
    fields: ["id", "name"],
    schema: z.array(categorySchema),
    ...options,
  });
