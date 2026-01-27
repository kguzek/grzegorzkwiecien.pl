import { z } from "zod";

import { orderedModelSchema } from "./ordered-model-schema";

export const categorySchema = orderedModelSchema.extend({
  name: z.string(),
});
