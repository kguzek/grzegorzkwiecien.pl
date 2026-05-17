import type { z } from "zod";

import { API_URL } from "@/constants";
import type { Locale } from "@/types";
import type { FetchFilters, StatusType } from "@/types/backend";

const setFilterSearchParams = (
  filters: FetchFilters,
  params: URLSearchParams,
  prefix = "filter",
): URLSearchParams => {
  for (const [key, value] of Object.entries(filters)) {
    const paramKey = `${prefix}[${key}]`;

    if (Array.isArray(value)) {
      for (const v of value) {
        params.append(`${paramKey}[]`, String(v));
      }
    } else if (value != null && typeof value === "object") {
      setFilterSearchParams(value, params, paramKey);
    } else if (value !== undefined && value !== null) {
      params.set(paramKey, String(value));
    }
  }

  return params;
};

const isTranslationObject = (
  obj: unknown,
): obj is { translations: Record<string, unknown>[] } => {
  return (
    obj != null &&
    typeof obj === "object" &&
    "translations" in obj &&
    typeof obj.translations === "object"
  );
};

function translateData(
  locale: Locale,
  {
    translations,
    ...item
  }: Record<string, unknown> & {
    translations?: Record<string, unknown>[];
  },
) {
  for (const [key, value] of Object.entries(item)) {
    if (value == null) {
      continue;
    }
    if (isTranslationObject(value)) {
      item[key] = translateData(
        locale,
        value as { translations: Record<string, unknown>[] },
      );
    } else if (Array.isArray(value)) {
      item[key] = value.map((v) =>
        isTranslationObject(v) ? translateData(locale, v) : v,
      );
    }
  }
  if (translations == null || translations?.length == 0) {
    return item;
  }
  // don't translate the id
  const { id, Languages_code, ...translation } =
    translations.length === 1
      ? translations[0]
      : (translations.find((t) => t.Languages_code === locale) ??
        translations[0]);
  return { ...item, ...translation };
}

export interface FetchOptions {
  status?: StatusType;
  options?: RequestInit;
  filters?: FetchFilters;
  limit?: number;
  locale?: Locale | null;
}

interface FetchArgs extends FetchOptions {
  endpoint: string;
  fields?: string[];
}

export function fetchData<T extends z.ZodSchema>(
  args: FetchArgs & { schema: T },
): Promise<z.infer<T>>;
export function fetchData(args: FetchArgs): Promise<null>;

export async function fetchData({
  endpoint,
  schema,
  fields = [],
  status,
  options,
  filters = {},
  limit,
  locale = null,
}: FetchArgs & {
  schema?: z.ZodSchema;
}) {
  const params = new URLSearchParams();
  if (status != null) {
    params.set("filter[status]", status);
  }
  if (locale != null) {
    params.set(
      `deep[translations][_filter][Languages_code][code][_eq]`,
      locale,
    );
    if (fields.length === 0) {
      fields.push("*");
    }
    fields.push("translations.*");
  }
  if (fields.length > 0) {
    params.set("fields", fields.join(","));
  }
  if (limit != null) {
    params.set("limit", limit.toString());
  }
  setFilterSearchParams(filters, params);
  const search = params.size === 0 ? "" : `?${params.toString()}`;
  const url = `${API_URL}/items/${endpoint}${search}`;
  const response = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...options?.headers },
    next: { revalidate: 300 },
  });
  if (response.status < 200 || response.status > 299) {
    throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
  }
  if (schema == null) {
    return null;
  }
  let { data } = await response.json();
  if (locale != null) {
    data = Array.isArray(data)
      ? data.map((item) => translateData(locale, item))
      : translateData(locale, data);
  }
  const result = schema.parse(data);
  return result;
}
