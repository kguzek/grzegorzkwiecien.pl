"use client";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { NavbarItem } from "./navbar-item";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-background border-border fixed top-0 right-0 left-0 z-50 border-b py-1.5 shadow-sm">
      <div className="mx-auto max-w-7xl px-4">
        <ul className="hidden items-center justify-center gap-4 sm:gap-20 md:flex">
          <NavbarItem href="/" label="Home" />
          <NavbarItem href="/about" label="O mnie" />
          <NavbarItem href="/portfolio" label="Portfolio" />
          <NavbarItem href="/contact" label="Kontakt" />
        </ul>

        <div className="flex items-center justify-between md:hidden">
          <div className="text-foreground text-lg font-semibold">Portfolio</div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-6">
                <ul className="space-y-2">
                  <NavbarItem
                    href="/"
                    label="Home"
                    onClick={() => setOpen(false)}
                  />
                  <NavbarItem
                    href="/about"
                    label="O mnie"
                    onClick={() => setOpen(false)}
                  />
                  <NavbarItem
                    href="/portfolio"
                    label="Portfolio"
                    onClick={() => setOpen(false)}
                  />
                  <NavbarItem
                    href="/contact"
                    label="Kontakt"
                    onClick={() => setOpen(false)}
                  />
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
