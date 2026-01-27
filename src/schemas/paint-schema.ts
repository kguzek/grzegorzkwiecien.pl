import { z } from "zod";

import { modelSchema } from "./model-schema";

export const paintSchema = modelSchema.extend({
  name: z.string(),
});
