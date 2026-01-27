import { z } from "zod";

export const numericSchema = z.int().positive();
