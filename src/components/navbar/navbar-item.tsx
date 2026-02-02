"use client";
import type { Route } from "next";

import { Link } from "@/components/link";

export function NavbarItem({ href, label }: { href: Route; label: string }) {
  return (
    <li className="text-lg">
      <Link href={href}>{label}</Link>
    </li>
  );
}
