const apiUrl = process.env.DIRECTUS_PUBLIC_URL;
if (apiUrl == null) {
  throw new Error("Missing API URL environment variable");
}

export const API_URL = apiUrl;

export const STATUS_TYPES = ["draft", "published"] as const;
