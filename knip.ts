import type { KnipConfig } from "knip";

const config: KnipConfig = {
  entry: ["src/entry-*.tsx", "scripts/static.test.mjs"],
  project: ["src/**", "scripts/**/*.mjs"],
};

export default config;
