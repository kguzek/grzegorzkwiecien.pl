"use client";

import Image from "next/image";
import AbsoluteLink from "next/link";

import plFlag from "@/assets/flags/pl.svg";
import ukFlag from "@/assets/flags/uk.svg";
import type { Locale } from "@/types";

const LOCALE_FLAGS: Record<Locale, string> = {
  en: ukFlag,
  pl: plFlag,
};

export function LanguageSwitcher({
  locale,
  pathname,
}: {
  locale: Locale;
  pathname: string;
}) {
  const nextLocale: Locale = locale.toLowerCase() === "en" ? "pl" : "en";
  const flag = LOCALE_FLAGS[nextLocale];
  return (
    <AbsoluteLink
      className="w-full min-w-8 border text-center md:w-[unset]"
      href={`/${nextLocale}${pathname}`}
    >
      <Image src={flag} className="w-8" alt={nextLocale} />
    </AbsoluteLink>
  );
}
