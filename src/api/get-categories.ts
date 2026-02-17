import { z } from "zod";

import { categorySchema } from "@/schemas/category-schema";

import { fetchData } from "./fetch-data";

export const getCategories = () =>
  fetchData({
    endpoint: "Categories",
    fields: ["id", "name"],
    schema: z.array(categorySchema),
  });
