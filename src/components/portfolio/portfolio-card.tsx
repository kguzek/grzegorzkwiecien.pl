"use client";

import { useTranslations } from "next-intl";
import type { ImageProps } from "next/image";

import { Link } from "@/components/link";
import { getPaintingPaints } from "@/lib/get-painting-paints";
import { getPaintingTitle } from "@/lib/get-painting-title";
import { cn } from "@/lib/utils";
import type { PaintingWithUrl } from "@/types";

import { ImageWithLoader } from "../image-with-loader";

export function PortfolioCard({
  painting,
  isLink = true,
  isHoverable = true,
  hasHeader = false,
  className,
  ...props
}: Omit<ImageProps, "src" | "alt"> & {
  isLink?: boolean;
  isHoverable?: boolean;
  hasHeader?: boolean;
  painting: PaintingWithUrl;
}) {
  const t = useTranslations("portfolio");
  const tCommon = useTranslations("common");

  const card = (
    <>
      <ImageWithLoader
        type="skeleton"
        alt={painting.description || t("noDescription")}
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
        {painting.description ?? (
          <span className="italic">{tCommon("noDescription")}</span>
        )}
        ,{" "}
        {painting.year ?? (
          <span className="italic">{tCommon("unknownYear")}</span>
        )}
        , {getPaintingPaints(painting, t("oil"), " + ")},{" "}
        {painting.material.name}
      </div>
    </>
  );
  return (
    <article className="bg-background relative w-fit">
      {hasHeader ? (
        <h4 className="my-4 text-center text-lg font-medium max-md:font-semibold sm:text-2xl">
          {getPaintingTitle(painting)}
        </h4>
      ) : null}
      {isLink ? (
        <Link
          href={`/portfolio/painting/${painting.id}`}
          className="group grid size-fit place-items-center"
        >
          {card}
        </Link>
      ) : (
        card
      )}
    </article>
  );
}
