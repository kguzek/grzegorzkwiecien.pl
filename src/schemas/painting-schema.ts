import { z } from "zod";

import { STATUS_TYPES } from "@/constants";

import { categorySchema } from "./category-schema";
import { materialSchema } from "./material-schema";
import { numericSchema } from "./numeric-schema";
import { orderedModelSchema } from "./ordered-model-schema";
import { paintSchema } from "./paint-schema";

export const paintingSchema = orderedModelSchema.extend({
  description: z.string().nullable(),
  year: numericSchema.nullable(),
  width: numericSchema.nullable(),
  height: numericSchema.nullable(),
  image: z.uuid(),
  columns: numericSchema,
  rows: numericSchema,
  available: z.boolean(),
  paints: z.array(z.object({ Paints_id: paintSchema })),
  category: categorySchema,
  material: materialSchema,
  showInCarousel: z.boolean().nullish(),
  status: z.enum(STATUS_TYPES),
});
