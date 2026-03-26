import { AboutPreview } from "@/components/about";
import { ContactPreview } from "@/components/contact";
import { Hero } from "@/components/homepage";
import { PaddingWrapper } from "@/components/padding-wrapper";
import { PortfolioPreview } from "@/components/portfolio";

export default function IndexPage() {
  return (
    <div className="flex min-h-svh flex-col">
      <Hero />
      <PaddingWrapper className="space-y-10">
        <AboutPreview />
        <PortfolioPreview />
        <ContactPreview />
      </PaddingWrapper>
    </div>
  );
}
