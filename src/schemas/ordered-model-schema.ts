import { z } from "zod";

import { modelSchema } from "./model-schema";

export const orderedModelSchema = modelSchema.extend({
  sort: z.int().nullable(),
});
