"use client";

import { Route } from "next";
import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";
import type { Painting } from "@/types";

import { GoBack } from "../navigation-links";
import { PageTitle } from "../page-title";
import { SINGLE_PAINTING_SIZE } from "./constants";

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
  return (
    <article className="flex flex-col gap-10">
      <header>
        <GoBack href={`/portfolio/category/${painting.category.id}`}>
          Powrót do obrazów
        </GoBack>

        <PageTitle>Obraz {painting.id}</PageTitle>
      </header>
      <p>
        {painting.year} - {painting.description}
      </p>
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
            "h-full max-h-200 w-fit object-contain",
            isZoomedIn ? "cursor-zoom-out" : "cursor-zoom-in",
          )}
        />
      </button>
    </article>
  );
}
