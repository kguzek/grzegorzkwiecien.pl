import { getLocale, getTranslations } from "next-intl/server";

import { getPaintings } from "@/api/get-paintings";

import { Heading } from "../heading";
import { HomepageHeading } from "../homepage";
import { Section } from "../section";
import { PortfolioPreviewContent } from "./portfolio-preview-content";

export async function PortfolioPreview() {
  const t = await getTranslations("portfolio");
  const locale = await getLocale();
  const previewPaintings = await getPaintings({
    locale,
    filters: { showInCarousel: true },
  });
  return (
    <Section
      id="portfolio-preview"
      className="mb-20 flex flex-col items-start gap-4"
    >
      <div className="flex flex-col gap-4 self-center lg:self-end">
        <HomepageHeading>{t("title")}</HomepageHeading>
        <Heading heading={t("painting")} subheading={t("dateRange")} />
      </div>
      <PortfolioPreviewContent paintings={previewPaintings} />
    </Section>
  );
}
