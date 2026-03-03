import Image from "next/image";

import type { PaintingWithUrl } from "@/types";

/** Modified from https://botdanny.github.io/react-stacked-center-carousel */
export function PortfolioCarouselCard({
  data,
  dataIndex,
}: {
  data: PaintingWithUrl[];
  dataIndex: number;
}) {
  const painting = data[dataIndex % data.length];
  return (
    <div
      style={{
        width: "100%",
        height: 500,
        userSelect: "none",
      }}
    >
      <Image
        style={{
          height: "100%",
          width: "100%",
          objectFit: "cover",
          borderRadius: 0,
        }}
        width={300}
        height={500}
        alt={painting.description || "brak opisu obrazu"}
        draggable={false}
        src={painting.imageUrl}
      />
    </div>
  );
}
