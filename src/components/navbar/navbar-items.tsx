import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { NavbarItem } from "./navbar-item";

export function NavbarItems({
  setNavbarOpen,
  className,
  ...props
}: ComponentProps<"ul"> & {
  setNavbarOpen: (open: boolean) => void;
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
    </ul>
  );
}
