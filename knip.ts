import type { KnipConfig } from "knip";

const config: KnipConfig = {
  project: ["src/**"],
  ignore: [
    "src/components/ui/**", // not all shadcn components are used
  ],
  ignoreDependencies: [".*prettier.*", ".*eslint.*"],
};

export default config;
