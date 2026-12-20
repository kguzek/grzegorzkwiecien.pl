import { AboutPreview } from "@/components/about";
import { ContactPreview } from "@/components/contact";
import { Hero } from "@/components/homepage";
import { PaddingWrapper } from "@/components/padding-wrapper";
import { PortfolioPreview } from "@/components/portfolio";
import type { PaintingWithUrl } from "@/types";
import type { AboutSectionData } from "@/types/backend";

export default function IndexPage({
  sections,
  paintings,
}: {
  sections: AboutSectionData[];
  paintings: PaintingWithUrl[];
}) {
  return (
    <div className="flex min-h-svh flex-col">
      <Hero />
      <PaddingWrapper className="space-y-10">
        <AboutPreview sections={sections} />
        <PortfolioPreview paintings={paintings} />
        <ContactPreview />
      </PaddingWrapper>
    </div>
  );
}
