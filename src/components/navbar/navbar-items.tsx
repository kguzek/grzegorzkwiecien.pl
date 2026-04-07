import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";
import { Locale } from "@/types";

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
      <NavbarItem href="/" label="Home" onClick={closeNavbar} />
      <NavbarItem href="/about" label="O mnie" onClick={closeNavbar} />
      <NavbarItem href="/portfolio" label="Portfolio" onClick={closeNavbar} />
      <NavbarItem href="/contact" label="Kontakt" onClick={closeNavbar} />
      <LanguageSwitcher locale={locale} pathname={pathname} />
    </ul>
  );
}
