import {
  CONTACT_FORM_PATH,
  DATA_PROTECTION_PATH,
  DEFAULT_LOCALE,
  PRIVACY_POLICY_PATH,
  SUPPORTED_LOCALES,
  TERMS_OF_SERVICE_PATH,
} from "@/constants";
import type { Locale } from "@/types";

export const DEFAULT_CATEGORY_ID = 2;

const fixedPages = {
  "/": "home",
  "/about": "about",
  "/portfolio": "portfolio",
  [CONTACT_FORM_PATH]: "contact",
  [DATA_PROTECTION_PATH]: "data-protection",
  [PRIVACY_POLICY_PATH]: "privacy-policy",
  [TERMS_OF_SERVICE_PATH]: "terms-of-service",
} as const;

export const FIXED_PATHS = Object.keys(fixedPages);

export function localizedPath(locale: Locale, pathname: string) {
  if (locale === DEFAULT_LOCALE) return pathname;
  return `/${locale}${pathname.replace(/^\/(?=$|[?#])/, "")}`;
}

export type PageRoute = {
  pathname: string;
  locale: Locale;
} & (
  | {
      page: (typeof fixedPages)[keyof typeof fixedPages] | "not-found";
    }
  | { page: "category"; id: number }
  | { page: "painting"; id: number }
);

export function matchRoute(urlPathname: string): PageRoute {
  const segments = urlPathname.replace(/\/+$/, "").split("/");
  const locale = SUPPORTED_LOCALES.find((item) => item === segments[1]);
  const pathname = (locale ? segments.slice(2) : segments.slice(1)).join("/");
  const path = `/${pathname}`;
  const location = { pathname: path, locale: locale ?? DEFAULT_LOCALE };

  if (Object.hasOwn(fixedPages, path)) {
    return { ...location, page: fixedPages[path as keyof typeof fixedPages] };
  }
  const match = /^\/portfolio\/(category|painting)\/([1-9]\d*)$/.exec(path);
  if (match && Number.isSafeInteger(Number(match[2]))) {
    return {
      ...location,
      page: match[1] === "category" ? "category" : "painting",
      id: Number(match[2]),
    };
  }
  return { ...location, page: "not-found" };
}
