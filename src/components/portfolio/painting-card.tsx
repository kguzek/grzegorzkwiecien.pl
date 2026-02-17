import Image from "next/image";

import type { PaintingWithUrl } from "@/types";

export function PaintingCard({ painting }: { painting: PaintingWithUrl }) {
  return (
    <Image
      src={painting.imageUrl}
      alt={painting.description ?? "obraz bez opisu"}
      width={300}
      height={200}
    />
  );
}
