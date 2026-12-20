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
  const translation =
    translations.length === 1
      ? translations[0]
      : (translations.find((t) => t.Languages_code === locale) ??
        translations[0]);
  const translatedFields = { ...translation };
  delete translatedFields.id;
  delete translatedFields.Languages_code;
  return { ...item, ...translatedFields };
}

export interface FetchOptions {
  status?: StatusType;
  filters?: FetchFilters;
  locale: Locale;
  signal?: AbortSignal;
}

interface FetchArgs extends FetchOptions {
  endpoint: "About" | "Categories" | "Paintings";
  fields?: string[];
}

export async function fetchData<T extends z.ZodSchema>({
  endpoint,
  schema,
  fields = ["*"],
  status,
  filters = {},
  locale,
  signal,
}: FetchArgs & { schema: T }): Promise<z.infer<T>> {
  if (!API_URL) {
    throw new Error("Missing DIRECTUS_PUBLIC_URL");
  }

  const params = new URLSearchParams({
    limit: "-1",
    fields: [...fields, "translations.*"].join(","),
    "deep[translations][_filter][Languages_code][code][_eq]": locale,
  });
  if (status != null) {
    params.set("filter[status]", status);
  }
  setFilterSearchParams(filters, params);

  const response = await fetch(`${API_URL}/items/${endpoint}?${params}`, {
    cache: "no-cache",
    credentials: "omit",
    signal: signal ?? AbortSignal.timeout(15000),
  });
  if (!response.ok) {
    throw new Error(
      `Directus ${endpoint}: HTTP ${response.status} ${response.statusText}`,
    );
  }
  const { data } = await response.json();
  return schema.parse(
    Array.isArray(data)
      ? data.map((item) => translateData(locale, item))
      : data,
  );
}
