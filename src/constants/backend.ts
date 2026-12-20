const apiUrl = process.env.DIRECTUS_PUBLIC_URL;

if (apiUrl == null) {
  throw new Error("Missing API URL environment variable");
}

export const API_URL = apiUrl;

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
