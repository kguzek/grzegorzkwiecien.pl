"use client";

import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { NavbarItems } from "./navbar-items";

const ROUTE_NAME_MAPPINGS: Partial<Record<string, string>> = {
  about: "o mnie",
  contact: "kontakt",
};

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const segment = pathname.split("/")[1] || "home";

  return (
    <nav className="bg-background border-border fixed top-0 right-0 left-0 z-50 border-b py-1.5 shadow-sm">
      <NavbarItems setNavbarOpen={setOpen} className="max-md:hidden" />

      <div className="flex items-center justify-between px-2 md:hidden">
        <h2 className="text-foreground text-lg font-semibold capitalize">
          {ROUTE_NAME_MAPPINGS[segment] || segment}
        </h2>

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
            <NavbarItems setNavbarOpen={setOpen} />
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
