import { z } from "zod";

import { modelSchema } from "./model-schema";

export const materialSchema = modelSchema.extend({
  name: z.string(),
});
