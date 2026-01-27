import type { z } from "zod";

import { API_URL } from "@/constants";
import { StatusType } from "@/types/backend";

export const fetchData = async <T extends z.ZodSchema>({
  endpoint,
  schema,
  fields = [],
  status = "published",
}: {
  endpoint: string;
  schema: T;
  fields?: string[];
  status?: StatusType;
}): Promise<z.infer<T>> => {
  const params = new URLSearchParams({ "filter[status]": status });
  if (fields.length > 0) {
    params.set("fields", fields.join(","));
  }
  const url = `${API_URL}/items/${endpoint}?${params.toString()}`;
  const response = await fetch(url);
  if (response.status !== 200) {
    throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
  }
  const { data } = await response.json();
  const result = schema.parse(data);
  return result;
};
