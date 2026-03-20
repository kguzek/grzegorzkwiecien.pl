import Link from "next/link";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function FooterLink({
  label,
  className,
  ...props
}: ComponentProps<typeof Link> & { label: string }) {
  return (
    <Link className={cn(className)} {...props}>
      {label}
    </Link>
  );
}
