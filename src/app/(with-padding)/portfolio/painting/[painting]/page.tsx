import { notFound } from "next/navigation";

import { getPaintingById } from "@/api/get-painting-by-id";
import { PaintingPage } from "@/components/portfolio";

export default async function SinglePaintingPage({
  params,
}: PageProps<"/portfolio/painting/[painting]">) {
  const { painting: paintingId } = await params;
  const painting = await getPaintingById(paintingId);
  if (painting == null) {
    notFound();
  }
  return <PaintingPage painting={painting} />;
}
