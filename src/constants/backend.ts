const apiUrl = process.env.DIRECTUS_PUBLIC_URL;
const mailerApiKey = process.env.DIRECTUS_MAILER_API_KEY;

if (apiUrl == null) {
  throw new Error("Missing API URL environment variable");
}
if (mailerApiKey == null) {
  console.warn("Missing mailer API key, proceeding");
}

export const API_URL = apiUrl;
export const MAILER_API_KEY = mailerApiKey;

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
