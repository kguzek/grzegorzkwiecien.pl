import { z } from "zod";

import { aboutSchema } from "@/schemas/about-schema";

import type { FetchOptions } from "./fetch-data";
import { fetchData } from "./fetch-data";

export const getAboutSections = (options: FetchOptions) =>
  fetchData({
    endpoint: "About",
    schema: z.array(aboutSchema),
    ...options,
  });
