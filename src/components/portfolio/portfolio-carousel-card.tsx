import { Dot } from "lucide-react";
import Image from "next/image";

import type { PaintingWithUrl } from "@/types";

import { NavigationLink } from "../navigation-links";
import { PortfolioCard } from "./portfolio-card";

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
          <PortfolioCard
            painting={painting}
            className="size-full rounded-none"
            width={300}
            height={500}
            draggable={false}
            isLink={isCenterSlide}
          />
        </button>
      </div>
    </div>
  );
}
