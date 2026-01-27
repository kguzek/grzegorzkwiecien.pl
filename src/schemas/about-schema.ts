import { z } from "zod";

import { orderedModelSchema } from "./ordered-model-schema";

export const aboutSchema = orderedModelSchema.extend({
  heading: z.string(),
  content: z.string(),
  image: z.uuid(),
  imageAlt: z.string(),
});
