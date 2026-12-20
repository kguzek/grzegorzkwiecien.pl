import { VisuallyHidden } from "radix-ui";
import { useRef, useState } from "react";
import { useTranslations } from "use-intl";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Painting } from "@/types";

import { ImageWithLoader } from "../image-with-loader";
import { SINGLE_PAINTING_SIZE } from "./constants";
import { PaintingDetail } from "./painting-detail";

export function PaintingImageZoom({
  painting,
  fullSizeImageUrl,
  previewImageUrl,
}: {
  painting: Painting;
  fullSizeImageUrl: string;
  previewImageUrl: string;
}) {
  const t = useTranslations("portfolio");
  const tCommon = useTranslations("common");
  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 });
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const imageAlt = painting.description || t("noDescription");

  const handleMove = (e: React.MouseEvent) => {
    const rect = ref.current!.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setPos({
      x: Math.min(Math.max(x, 0), 1),
      y: Math.min(Math.max(y, 0), 1),
    });
  };

  const previewSize = SINGLE_PAINTING_SIZE.preview;
  const fullSize = SINGLE_PAINTING_SIZE.full;

  const overflowPercent = (100 * (fullSize - previewSize)) / fullSize;

  const translateX = -pos.x * overflowPercent;
  const translateY = -pos.y * overflowPercent;

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger
        ref={ref}
        onMouseMove={handleMove}
        className="group relative inline-block cursor-zoom-in overflow-hidden md:w-175"
      >
        <ImageWithLoader
          alt={imageAlt}
          src={previewImageUrl}
          width={previewSize}
          height={0}
          className="block h-auto w-full"
          loading="eager"
          fetchPriority="high"
        />
        <ImageWithLoader
          alt={t("fullSize", { alt: imageAlt })}
          src={fullSizeImageUrl}
          width={fullSize}
          height={0}
          className="pointer-events-none invisible absolute top-0 left-0 max-w-none group-hover:visible"
          style={{
            transform: `translate(${translateX}%, ${translateY}%)`,
          }}
        />
      </DialogTrigger>
      <DialogContent
        className="grid min-h-30 w-auto! min-w-60 place-items-center rounded-none border-none p-0!"
        style={{
          maxHeight: "90vh",
          maxWidth: fullSize,
        }}
      >
        <VisuallyHidden.Root>
          <DialogHeader>
            <DialogTitle>{imageAlt}</DialogTitle>
            <DialogDescription asChild>
              <PaintingDetail
                label={t("year")}
                value={painting.year}
                unknownValue={tCommon("unknownYear")}
              />
            </DialogDescription>
          </DialogHeader>
        </VisuallyHidden.Root>
        <ImageWithLoader
          alt={t("fullSize", { alt: imageAlt })}
          src={fullSizeImageUrl}
          width={fullSize}
          height={0}
          loading="eager"
          className="size-full max-h-[90vh] object-scale-down"
        />
      </DialogContent>
    </Dialog>
  );
}
