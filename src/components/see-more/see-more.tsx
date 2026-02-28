import { Route } from "next";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { Button } from "../ui/button";

export function SeeMore({
  href,
  className,
}: {
  href: Route;
  className?: string;
}) {
  return (
    <Button variant="link" asChild>
      <Link href={href} className={cn("underline", className)}>
        Zobacz więcej
      </Link>
    </Button>
  );
}
