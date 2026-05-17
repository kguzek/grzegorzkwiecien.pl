import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { getImageUrl } from "@/api/get-image-url";
import { getPaintingById } from "@/api/get-painting-by-id";
import { PaintingPage } from "@/components/portfolio";
import { SINGLE_PAINTING_SIZE } from "@/components/portfolio/constants";

export default async function SinglePaintingPage({
  params,
}: PageProps<"/[locale]/portfolio/painting/[painting]">) {
  const { painting: paintingId } = await params;
  const locale = await getLocale();
  const painting = await getPaintingById({ id: paintingId, locale });
  if (painting == null) {
    notFound();
  }
  const previewImageUrl = getImageUrl(
    painting.image,
    SINGLE_PAINTING_SIZE.preview,
  );
  const fullSizeImageUrl = getImageUrl(painting.image);
  return (
    <PaintingPage
      painting={painting}
      previewImageUrl={previewImageUrl}
      fullSizeImageUrl={fullSizeImageUrl}
    />
  );
}
