import { ChevronLeft, ChevronRight } from "lucide-react";
import type { RefObject } from "react";
import type { StackedCarousel } from "react-stacked-center-carousel";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PortfolioCarouselArrow({
  direction,
  carouselRef,
}: {
  direction: "left" | "right";
  carouselRef: RefObject<StackedCarousel | undefined>;
}) {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight;
  return (
    <Button
      variant="ghost"
      className={cn(
        "absolute z-10 size-20 cursor-pointer hover:bg-transparent max-sm:-mt-64 max-sm:px-0! sm:top-2/5",
        direction === "left" ? "left-0 sm:left-2.5" : "right-0 sm:right-2.5",
      )}
      onClick={() => {
        const carousel = carouselRef.current;
        if (carousel == null) {
          return;
        }
        if (direction === "left") {
          carousel.goBack();
        } else {
          carousel.goNext();
        }
      }}
    >
      <Icon className="size-16" />
    </Button>
  );
}
