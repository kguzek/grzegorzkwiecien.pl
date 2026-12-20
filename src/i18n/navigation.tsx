import { createContext, useContext } from "react";
import type { ComponentProps } from "react";
import { useLocale } from "use-intl";

import { localizedPath } from "@/routes";
import type { Locale } from "@/types";

export const PathnameContext = createContext("/");
export const usePathname = () => useContext(PathnameContext);

export function Link({
  href,
  locale,
  ...props
}: Omit<ComponentProps<"a">, "href"> & { href: string; locale?: Locale }) {
  const currentLocale = useLocale();
  const localizedHref =
    href.startsWith("/") && !href.startsWith("//")
      ? localizedPath(locale ?? currentLocale, href)
      : href;
  return <a href={localizedHref} hrefLang={locale} {...props} />;
}
