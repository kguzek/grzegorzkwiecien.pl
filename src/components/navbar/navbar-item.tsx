"use client";
import type { Route } from "next";
import type { LinkProps } from "next/link";
import { usePathname } from "next/navigation";

import { Link } from "@/components/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function NavbarItem({
  label,
  ...props
}: LinkProps & {
  href: Route;
  label: string;
}) {
  const pathname = usePathname();
  const isActive = [pathname, `/${pathname.split("/")[1]}`].includes(
    props.href,
  );

  return (
    <li>
      <Button
        variant="ghost"
        className={cn(
          "h-auto w-full justify-start px-4 py-3 text-lg font-semibold",
          {
            "bg-accent": isActive,
          },
        )}
        asChild
      >
        <Link {...props}>{label}</Link>
      </Button>
    </li>
  );
}
