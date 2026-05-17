"use client";

import { Route } from "next";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

import { Link } from "@/components/link";
import { getPaintingPaints } from "@/lib/get-painting-paints";
import { getPaintingTitle } from "@/lib/get-painting-title";
import { scrollToTop } from "@/lib/scroll-to-top";
import type { Painting } from "@/types";

import { GoBack } from "../navigation-links";
import { PageTitle } from "../page-title";
import { Button } from "../ui/button";
import { PaintingDetail } from "./painting-detail";
import { PaintingImageZoom } from "./painting-image-zoom";

export function PaintingPage({
  painting,
  previewImageUrl,
  fullSizeImageUrl,
}: {
  painting: Painting;
  previewImageUrl: Route;
  fullSizeImageUrl: Route;
}) {
  const t = useTranslations("portfolio");
  const tCommon = useTranslations("common");

  const orderParams = new URLSearchParams({
    paintingId: painting.id.toString(),
    paintingTitle: painting.description ?? "",
  });
  const orderUrl = `/contact?${orderParams.toString()}` as const;

  useEffect(() => {
    const timeout = setTimeout(() => {
      scrollToTop();
    }, 20);
    return () => {
      clearTimeout(timeout);
    };
  }, [painting.id]);

  return (
    <article className="flex flex-col gap-10">
      <header>
        <GoBack href={`/portfolio/category/${painting.category.id}`}>
          {t("backToPaintings")}
        </GoBack>
      </header>
      <div className="flex gap-4 max-md:flex-col lg:gap-10">
        <PaintingImageZoom
          painting={painting}
          previewImageUrl={previewImageUrl}
          fullSizeImageUrl={fullSizeImageUrl}
        />
        <div className="flex flex-col justify-between gap-4 lg:gap-10">
          <PageTitle className="lg:text-6xl">
            {getPaintingTitle(painting)}
          </PageTitle>
          <div className="flex flex-col gap-8 sm:items-start">
            <div className="whitespace-nowrap">
              <PaintingDetail
                label={t("yearOfCreation")}
                value={painting.year}
                unknownValue={tCommon("unknownYear")}
              />
              <PaintingDetail
                label={painting.paints.length > 1 ? t("paints") : t("paint")}
                value={getPaintingPaints(painting, t("oil"))}
              />
              <PaintingDetail
                label={t("material")}
                value={painting.material.name.trim()}
              />
              <PaintingDetail
                label={t("dimensions")}
                unknownValue={tCommon("unknownValue")}
                value={
                  painting.width == null || painting.height == null
                    ? null
                    : `${painting.width} x ${painting.height} cm`
                }
              />
              <PaintingDetail
                label={t("availability")}
                unknownValue={tCommon("unknownValue")}
                value={
                  painting.available ? (
                    <span className="text-green-600">
                      {tCommon("available")}{" "}
                    </span>
                  ) : (
                    <span className="text-red-600">
                      {tCommon("unavailable")}
                    </span>
                  )
                }
              />
            </div>
            <Button asChild className="bg-foreground sm:rounded-lg">
              <Link href={orderUrl}>{t("inquireAboutPainting")}</Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
