/// <reference types="vite/client" />
import type { SUPPORTED_LOCALES } from "@/constants/i18n";

import type messages from "./messages/pl.json";

declare module "use-intl" {
  interface AppConfig {
    Locale: (typeof SUPPORTED_LOCALES)[number];
    Messages: typeof messages;
  }
}
