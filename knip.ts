import type { KnipConfig } from "knip";

const config: KnipConfig = {
  project: ["src/**"],
  ignore: [
    "src/components/ui/**", // not all shadcn components are used
  ],
  ignoreDependencies: [".*prettier.*", ".*eslint.*", "lint-staged"],
};

export default config;
