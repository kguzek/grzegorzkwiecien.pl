import type { z } from "zod";

import { API_URL } from "@/constants";
import { StatusType } from "@/types/backend";

export const fetchData = async <T extends z.ZodSchema>({
  endpoint,
  schema,
  fields = [],
  status,
  options,
}: {
  endpoint: string;
  schema: T;
  fields?: string[];
  status?: StatusType;
  options?: RequestInit;
}): Promise<z.infer<T>> => {
  const params = new URLSearchParams();
  if (status != null) {
    params.set("filter[status]", status);
  }
  if (fields.length > 0) {
    params.set("fields", fields.join(","));
  }
  const search = params.size === 0 ? "" : `?${params.toString()}`;
  const url = `${API_URL}/items/${endpoint}${search}`;
  console.log(url);
  const response = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...options?.headers },
    next: { revalidate: 300 },
  });
  if (response.status !== 200) {
    throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
  }
  const { data } = await response.json();
  const result = schema.parse(data);
  return result;
};
