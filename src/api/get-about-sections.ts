import { z } from "zod";

import { aboutSchema } from "@/schemas/about-schema";

import { fetchData } from "./fetch-data";

export const getAboutSections = () =>
  fetchData({ endpoint: "About", schema: z.array(aboutSchema) });
