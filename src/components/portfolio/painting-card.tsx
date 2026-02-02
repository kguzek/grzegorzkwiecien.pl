import Image from "next/image";

import { getImageUrl } from "@/api/get-image-url";
import type { Painting } from "@/types";

export function PaintingCard({ painting }: { painting: Painting }) {
  return (
    <div className="mt-10">
      <Image
        src={getImageUrl(painting.image)}
        alt={painting.description ?? "obraz bez opisu"}
        width={300}
        height={200}
      />
    </div>
  );
}
