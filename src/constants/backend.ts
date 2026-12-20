export const API_URL =
  import.meta.env.VITE_DIRECTUS_PUBLIC_URL?.replace(/\/+$/, "") ?? "";

export const STATUS_TYPES = ["draft", "published"] as const;

export const PAINTING_QUERY_FIELDS = [
  "*",
  "category.*",
  "category.translations.*",
  "material.*",
  "material.translations.*",
  "paints.Paints_id.*",
  "paints.Paints_id.translations.*",
];
