import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const cmsUrl = env.VITE_DIRECTUS_PUBLIC_URL || env.DIRECTUS_PUBLIC_URL || "";

  return {
    plugins: [react()],
    resolve: {
      alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    },
    // The CMS URL is public. Do not copy any server credentials into the bundle.
    define: {
      "import.meta.env.VITE_DIRECTUS_PUBLIC_URL": JSON.stringify(cmsUrl),
    },
  };
});
