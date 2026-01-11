import { Link } from "@/components/link";
import type { Route } from "next";

export function NavbarItem({ href, label }: { href: Route; label: string }) {
  return (
    <li>
      <Link href={href}>{label}</Link>
    </li>
  );
}
