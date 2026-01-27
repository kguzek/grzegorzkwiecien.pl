import { z } from "zod";

import { STATUS_TYPES } from "@/constants";
import { aboutSchema } from "@/schemas/about-schema";
import { paintingSchema } from "@/schemas/painting-schema";

export type Painting = z.infer<typeof paintingSchema>;
export type AboutSectionData = z.infer<typeof aboutSchema>;
export type StatusType = (typeof STATUS_TYPES)[number];
