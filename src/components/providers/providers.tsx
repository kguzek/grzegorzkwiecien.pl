import type { ReactNode } from "react";
import { IntlProvider } from "use-intl";

import en from "@/messages/en.json";
import pl from "@/messages/pl.json";
import type { Locale } from "@/types";

import { QueryClientWrapper } from "./query-client-wrapper";

const messages = { en, pl };

export function Providers({
  children,
  locale,
}: {
  children: ReactNode;
  locale: Locale;
}) {
  return (
    <IntlProvider
      timeZone="Europe/Warsaw"
      locale={locale}
      messages={messages[locale]}
    >
      <QueryClientWrapper>{children}</QueryClientWrapper>
    </IntlProvider>
  );
}
