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
        "absolute top-2/5 z-10 size-20 cursor-pointer hover:bg-transparent",
        direction === "left"
          ? "-left-10 sm:left-2.5"
          : "-right-10 sm:right-2.5",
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
      <Icon className="size-full" />
    </Button>
  );
}
