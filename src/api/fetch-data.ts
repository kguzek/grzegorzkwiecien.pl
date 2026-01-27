import type { z } from "zod";

const API_URL = "https://gkp-cms.guzek.uk/items";

export const fetchData = async (endpoint: string, schema: z.ZodSchema) => {
  const response = await fetch(`${API_URL}/${endpoint}`);
  if (response.status !== 200) {
    throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
  }
  const data = await response.json();
  const result = schema.parse(data);
  return result;
};
