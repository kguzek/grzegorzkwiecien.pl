import { getPaintings } from "@/api/get-paintings";

import { Heading } from "../heading";
import { HomepageHeading } from "../homepage";
import { Section } from "../section";
import { PortfolioPreviewContent } from "./portfolio-preview-content";

export async function PortfolioPreview() {
  const previewPaintings = await getPaintings({
    filters: { showInCarousel: true },
  });
  return (
    <Section
      id="portfolio-preview"
      className="mb-20 flex flex-col items-start gap-4"
    >
      <div className="flex flex-col gap-4 self-center lg:self-end">
        <HomepageHeading>Portfolio</HomepageHeading>
        <Heading heading="Malarstwo" subheading="1990 - 2020" />
      </div>
      <PortfolioPreviewContent paintings={previewPaintings} />
    </Section>
  );
}
