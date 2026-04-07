"use client";

import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { usePathname } from "@/hooks";
import type { Locale } from "@/types";

import { NavbarItems } from "./navbar-items";

export function Navbar({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations("navbar");

  const segment = pathname.split("/")[1] || "home";

  const navbarItemsProps = { setNavbarOpen: setOpen, locale, pathname };

  return (
    <nav className="bg-background border-border fixed top-0 right-0 left-0 z-50 border-b py-1.5 shadow-sm">
      <NavbarItems className="max-md:hidden" {...navbarItemsProps} />

      <div className="flex items-center justify-between px-2 md:hidden">
        <h2 className="text-foreground text-lg font-semibold capitalize">
          {segment === "about"
            ? t("routeMappings.about")
            : segment === "contact"
              ? t("routeMappings.contact")
              : segment}
        </h2>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">{t("toggleMenu")}</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-64">
            <SheetHeader>
              <SheetTitle>{t("menu")}</SheetTitle>
            </SheetHeader>
            <NavbarItems {...navbarItemsProps} />
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
