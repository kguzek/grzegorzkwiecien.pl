import Image from "next/image";
import type { ImageProps } from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import type { PaintingWithUrl } from "@/types";

export function PortfolioCard({
  painting,
  isLink = true,
  isHoverable = true,
  className,
  ...props
}: Omit<ImageProps, "src" | "alt"> & {
  isLink?: boolean;
  isHoverable?: boolean;
  painting: PaintingWithUrl;
}) {
  const card = (
    <>
      <Image
        alt={painting.description || "obraz bez opisu"}
        src={painting.imageUrl}
        className={cn(
          "object-cover transition-opacity group-hover:opacity-50",
          className,
        )}
        {...props}
      />
      <div
        className={cn(
          "absolute inset-0 m-auto size-fit opacity-0 transition-opacity md:text-lg",
          { "group-hover:opacity-100": isHoverable },
        )}
      >
        {painting.description ?? <span className="italic">brak opisu</span>},{" "}
        {painting.year ?? <span className="italic">nieznany rok</span>},{" "}
        {painting.paints.length === 0 ? null : (
          <>
            {painting.paints.map((paint) => paint.Paints_id.name).join(" + ")}
            ,{" "}
          </>
        )}
        {painting.material.name}
      </div>
    </>
  );
  return (
    <article className="bg-background relative size-full">
      {isLink ? (
        <Link
          href={`/portfolio/painting/${painting.id}`}
          className="group size-fit"
        >
          {card}
        </Link>
      ) : (
        card
      )}
    </article>
  );
}
