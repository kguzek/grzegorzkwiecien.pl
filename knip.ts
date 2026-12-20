import type { KnipConfig } from "knip";

const config: KnipConfig = {
  entry: ["src/entry-*.tsx", "scripts/static.test.mjs"],
  project: ["src/**"],
  ignore: [
    "src/components/ui/**", // not all shadcn components are used
  ],
  ignoreDependencies: [".*prettier.*"],
};

export default config;
