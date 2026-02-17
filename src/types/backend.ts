import { z } from "zod";

import { STATUS_TYPES } from "@/constants";
import { aboutSchema } from "@/schemas/about-schema";
import { categorySchema } from "@/schemas/category-schema";
import { paintingSchema } from "@/schemas/painting-schema";

export type Painting = z.infer<typeof paintingSchema>;
export type AboutSectionData = z.infer<typeof aboutSchema>;
export type Category = z.infer<typeof categorySchema>;
export type StatusType = (typeof STATUS_TYPES)[number];

export interface FetchFilters {
  [field: string]: string | number | boolean | FetchFilters;
}
