import type { KnipConfig } from "knip";

const config: KnipConfig = {
  entry: [
    "src/entry-*.tsx",
    "scripts/static.test.mjs",
    "public/locale-redirect.js",
  ],
  project: ["src/**", "scripts/**/*.mjs", "public/**/*.js"],
};

export default config;
