import Image from "next/image";
import { useRef, useState } from "react";

import { SINGLE_PAINTING_SIZE } from "./constants";

export function PaintingImageZoom({
  imageAlt,
  fullSizeImageUrl,
  previewImageUrl,
}: {
  imageAlt: string;
  fullSizeImageUrl: string;
  previewImageUrl: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 });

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

  // translate as a percentage of extra image beyond container
  const overflowPercent = (100 * (fullSize - previewSize)) / fullSize;

  const translateX = -pos.x * overflowPercent;
  const translateY = -pos.y * overflowPercent;

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className="group relative inline-block cursor-zoom-in overflow-hidden"
    >
      <Image
        alt={imageAlt}
        src={previewImageUrl}
        width={previewSize}
        height={0}
        className="block h-auto w-auto max-w-full"
        priority
      />

      <Image
        alt={`${imageAlt} - pełny rozmiar`}
        src={fullSizeImageUrl}
        width={fullSize}
        height={0}
        className="pointer-events-none invisible absolute top-0 left-0 max-w-none group-hover:visible"
        style={{
          transform: `translate(${translateX}%, ${translateY}%)`,
        }}
      />
    </div>
  );
}
