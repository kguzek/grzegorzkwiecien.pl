import { z } from "zod";

import { numericSchema } from "./numeric-schema";

export const modelSchema = z.object({
  id: numericSchema,
});
