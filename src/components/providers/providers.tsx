import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";

import { QueryClientWrapper } from "./query-client-wrapper";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <NextIntlClientProvider>
      <QueryClientWrapper>{children}</QueryClientWrapper>
    </NextIntlClientProvider>
  );
}
