import { getPaintings } from "@/api/get-paintings";

import { SeeMore } from "../navigation-links";
import { PageTitle } from "../page-title";
import { Section } from "../section";
import { PortfolioCarousel } from "./portfolio-carousel";

export async function PortfolioPreview() {
  const previewPaintings = await getPaintings({ limit: 10 });
  return (
    <Section
      id="portfolio-preview"
      className="mb-20 flex flex-col items-start gap-4"
    >
      <PageTitle>Portfolio</PageTitle>
      <PortfolioCarousel paintings={previewPaintings} />
      <SeeMore className="ml-auto pr-0" href="/portfolio" />
    </Section>
  );
}
