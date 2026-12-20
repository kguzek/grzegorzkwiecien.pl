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
    sort: "sort,id",
    fields: [...fields, "translations.*"].join(","),
    "deep[translations][_filter][Languages_code][code][_eq]": locale,
  });
  if (status != null) {
    params.set("filter[status]", status);
  }
  setFilterSearchParams(filters, params);

  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(new Error("Directus request timed out")),
    15_000,
  );
  const cancel = () => controller.abort(signal?.reason);
  signal?.addEventListener("abort", cancel, { once: true });
  if (signal?.aborted) cancel();

  try {
    const items: Record<string, unknown>[] = [];
    const ids = new Set<unknown>();
    while (true) {
      params.set("offset", String(items.length));
      const response = await fetch(`${API_URL}/items/${endpoint}?${params}`, {
        cache: "no-cache",
        credentials: "omit",
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(
          `Directus ${endpoint}: HTTP ${response.status} ${response.statusText}`,
        );
      }
      const { data } = await response.json();
      if (!Array.isArray(data)) {
        throw new Error(`Directus ${endpoint}: expected a collection`);
      }
      // A server-side QUERY_LIMIT_MAX can make a nonempty page shorter than
      // requested. Continue to the end of the collection, using a stable sort.
      if (data.length === 0) break;
      for (const item of data) {
        if (ids.has(item?.id)) {
          throw new Error(`Directus ${endpoint}: repeated ID while paginating`);
        }
        ids.add(item?.id);
        items.push(translateData(locale, item));
      }
    }
    return schema.parse(items);
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", cancel);
  }
}
