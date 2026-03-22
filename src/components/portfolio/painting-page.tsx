"use client";

import { Route } from "next";
import Image from "next/image";
import { useEffect, useState } from "react";

import { Link } from "@/components/link";
import { getPaintingPaints } from "@/lib/get-painting-paints";
import { getPaintingTitle } from "@/lib/get-painting-title";
import { scrollToTop } from "@/lib/scroll-to-top";
import { cn } from "@/lib/utils";
import type { Painting } from "@/types";

import { GoBack } from "../navigation-links";
import { PageTitle } from "../page-title";
import { Button } from "../ui/button";
import { SINGLE_PAINTING_SIZE } from "./constants";
import { PaintingDetail } from "./painting-detail";

export function PaintingPage({
  painting,
  previewImageUrl,
  fullSizeImageUrl,
}: {
  painting: Painting;
  previewImageUrl: Route;
  fullSizeImageUrl: Route;
}) {
  const [isZoomedIn, setIsZoomedIn] = useState(false);
  const imageWidth = isZoomedIn
    ? SINGLE_PAINTING_SIZE.full
    : SINGLE_PAINTING_SIZE.preview;
  const imageUrl = isZoomedIn ? fullSizeImageUrl : previewImageUrl;

  const orderParams = new URLSearchParams({
    paintingId: painting.id.toString(),
    paintingTitle: painting.description ?? "",
  });
  const orderUrl = `/contact?${orderParams.toString()}` as const;

  useEffect(() => {
    // i have no idea why this is needed, but otherwise it maintins scroll position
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
          Powrót do obrazów
        </GoBack>
      </header>
      <div className="flex gap-4 max-md:flex-col lg:gap-10">
        <button
          aria-label={isZoomedIn ? "zmniejsz" : "powiększ"}
          onClick={() => {
            setIsZoomedIn((old) => !old);
          }}
        >
          <Image
            alt={painting.description || "obraz bez opisu"}
            src={imageUrl}
            width={imageWidth}
            height={isZoomedIn ? 0 : 800}
            className={cn(
              "h-full max-h-200 object-contain",
              isZoomedIn ? "cursor-zoom-out" : "cursor-zoom-in",
            )}
          />
        </button>
        <div className="flex flex-col justify-between gap-4 lg:gap-10">
          <PageTitle className="lg:text-6xl">
            {getPaintingTitle(painting)}
          </PageTitle>
          <div className="flex flex-col gap-8 sm:items-start">
            <div className="whitespace-nowrap">
              <PaintingDetail label="Rok powstania" value={painting.year} />
              <PaintingDetail
                label={painting.paints.length > 1 ? "Farby" : "Farba"}
                value={getPaintingPaints(painting)}
              />
              <PaintingDetail
                label="Materiał wykonania"
                value={painting.material.name.trim()}
              />
              <PaintingDetail
                label="Wymiary"
                unknownValue="nieznane"
                value={
                  painting.width == null || painting.height == null
                    ? null
                    : `${painting.width} x ${painting.height} cm`
                }
              />
              <PaintingDetail
                label="Dostępność"
                unknownValue="nieznana"
                value={
                  painting.available ? (
                    <span className="text-green-600">dostępny </span>
                  ) : (
                    <span className="text-red-600">niedostępny</span>
                  )
                }
              />
            </div>
            <Button asChild className="bg-foreground sm:rounded-lg">
              <Link href={orderUrl}>Zapytaj o obraz</Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
