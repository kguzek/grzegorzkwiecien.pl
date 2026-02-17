import { LucideIcon } from "lucide-react";
import { Route } from "next";
import Link from "next/link";

export function ContactDetail({
  icon: Icon,
  label,
  href,
}: {
  icon: LucideIcon;
  label: string;
  href: Route;
}) {
  return (
    <div className="flex items-center gap-8">
      <Icon size={30} />
      <Link className="text-lg hover:underline" href={href}>
        {label}
      </Link>
    </div>
  );
}
