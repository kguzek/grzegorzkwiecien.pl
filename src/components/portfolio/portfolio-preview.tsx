import { useTranslations } from "use-intl";

import type { PaintingWithUrl } from "@/types";

import { Heading } from "../heading";
import { HomepageHeading } from "../homepage";
import { Section } from "../section";
import { PortfolioPreviewContent } from "./portfolio-preview-content";

export function PortfolioPreview({
  paintings,
}: {
  paintings: PaintingWithUrl[];
}) {
  const t = useTranslations("portfolio");
  return (
    <Section
      id="portfolio-preview"
      className="mb-20 flex flex-col items-start gap-4"
    >
      <div className="flex flex-col gap-4 self-center lg:self-end">
        <HomepageHeading>{t("title")}</HomepageHeading>
        <Heading heading={t("painting")} subheading={t("dateRange")} />
      </div>
      {paintings.length > 0 && (
        <PortfolioPreviewContent
          key={paintings.map(({ id }) => id).join(",")}
          paintings={paintings}
        />
      )}
    </Section>
  );
}
