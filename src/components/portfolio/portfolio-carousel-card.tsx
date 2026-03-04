import { Dot } from "lucide-react";
import Image from "next/image";

import type { PaintingWithUrl } from "@/types";

import { NavigationLink } from "../navigation-links";

/** Modified from https://botdanny.github.io/react-stacked-center-carousel */
export function PortfolioCarouselCard({
  data,
  dataIndex,
  isCenterSlide,
  slideIndex,
  swipeTo,
}: {
  data: PaintingWithUrl[];
  dataIndex: number;
  isCenterSlide: boolean;
  slideIndex: number;
  swipeTo: (steps: number) => void;
}) {
  console.log(slideIndex, dataIndex);

  const painting = data[dataIndex % data.length];
  return (
    <div className="h-150 w-full select-none">
      <div className="size-full">
        <button
          className="h-11/12 w-full not-disabled:cursor-pointer"
          aria-label={`przewiń do pozycji ${slideIndex}`}
          disabled={isCenterSlide}
          onClick={() => {
            swipeTo(slideIndex);
          }}
        >
          <Image
            className="size-full rounded-none object-cover"
            width={300}
            height={500}
            alt={painting.description || "brak opisu obrazu"}
            draggable={false}
            src={painting.imageUrl}
          />
        </button>
        <div className="flex items-center gap-2">
          <NavigationLink href={`/portfolio/painting/${painting.id}`}>
            Obraz #{painting.id}
          </NavigationLink>
          <Dot />
          <NavigationLink href={`/portfolio/category/${painting.category.id}`}>
            {painting.category.name}
          </NavigationLink>
        </div>
      </div>
    </div>
  );
}
