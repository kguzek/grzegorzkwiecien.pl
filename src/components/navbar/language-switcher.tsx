"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";

import plFlag from "@/assets/flags/pl.svg";
import ukFlag from "@/assets/flags/uk.svg";
import { Link } from "@/components/link";
import type { Locale } from "@/types";

const LOCALE_FLAGS: Record<Locale, StaticImageData> = {
  en: ukFlag,
  pl: plFlag,
};

const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  pl: "Polski",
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
  const nextLocaleName = LOCALE_NAMES[nextLocale];
  return (
    <Link href={pathname} locale={nextLocale}>
      <Image src={flag} className="w-8" alt={`Switch to ${nextLocaleName}`} />
    </Link>
  );
}
