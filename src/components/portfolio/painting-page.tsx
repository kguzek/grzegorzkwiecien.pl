import Image from "next/image";

import { getImageUrl } from "@/api/get-image-url";
import type { Painting } from "@/types";

import { GoBack } from "../navigation-links";
import { PageTitle } from "../page-title";

const IMAGE_WIDTH = 1600;

export function PaintingPage({ painting }: { painting: Painting }) {
  return (
    <article className="flex flex-col gap-10">
      <header>
        <GoBack href="/portfolio">Powrót do obrazów</GoBack>

        <PageTitle>Obraz {painting.id}</PageTitle>
      </header>
      <p>
        {painting.year} - {painting.description}
      </p>
      <Image
        alt={painting.description || "obraz bez opisu"}
        src={getImageUrl(painting.image, IMAGE_WIDTH)}
        width={IMAGE_WIDTH}
        height={800}
        className="size-full max-h-200 object-contain"
      />
    </article>
  );
}
