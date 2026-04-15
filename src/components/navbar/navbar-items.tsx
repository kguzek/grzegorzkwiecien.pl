"use client";

import { useTranslations } from "next-intl";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

import { LanguageSwitcher } from "./language-switcher";
import { NavbarItem } from "./navbar-item";

export function NavbarItems({
  setNavbarOpen,
  className,
  locale,
  pathname,
  ...props
}: ComponentProps<"ul"> & {
  setNavbarOpen: (open: boolean) => void;
  locale: Locale;
  pathname: string;
}) {
  const t = useTranslations("navbar");
  const closeNavbar = () => {
    setNavbarOpen(false);
  };

  return (
    <ul
      className={cn(
        "flex justify-center gap-2 px-2 max-md:flex-col md:items-center md:gap-20",
        className,
      )}
      {...props}
    >
      <NavbarItem href="/" label={t("home")} onClick={closeNavbar} />
      <NavbarItem href="/about" label={t("about")} onClick={closeNavbar} />
      <NavbarItem
        href="/portfolio"
        label={t("portfolio")}
        onClick={closeNavbar}
      />
      <NavbarItem href="/contact" label={t("contact")} onClick={closeNavbar} />
      <li className="min-w-8 border max-md:self-center">
        <LanguageSwitcher locale={locale} pathname={pathname} />
      </li>
    </ul>
  );
}
