import { LucideIcon } from "lucide-react";
import { Route } from "next";

import { Link } from "@/components/link";
import { cn } from "@/lib/utils";

export function ContactDetail({
  icon: Icon,
  label,
  href,
}: {
  icon: LucideIcon | null;
  label: string;
  href: Route;
}) {
  return (
    <div className="flex items-center gap-8">
      {Icon == null ? null : <Icon size={30} />}
      <Link
        className={cn("hover:underline", { "text-lg": Icon != null })}
        href={href}
      >
        {label}
      </Link>
    </div>
  );
}
