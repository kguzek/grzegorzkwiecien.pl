import { z } from "zod";

import { STATUS_TYPES } from "@/constants";
import { paintingSchema } from "@/schemas/painting-schema";

export type Painting = z.infer<typeof paintingSchema>;
export type StatusType = (typeof STATUS_TYPES)[number];
