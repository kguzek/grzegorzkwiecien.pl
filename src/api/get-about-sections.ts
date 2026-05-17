import { z } from "zod";

import { aboutSchema } from "@/schemas/about-schema";
import type { Locale } from "@/types";

import { fetchData } from "./fetch-data";

export const getAboutSections = (options: { locale?: Locale } = {}) =>
  fetchData({
    endpoint: "About",
    schema: z.array(aboutSchema),
    fields: ["*", "translations.*"],
    ...options,
  });
