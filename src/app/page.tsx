import { AboutPreview } from "@/components/about";
import { ContactPreview } from "@/components/contact";
import { Hero } from "@/components/hero";
import { PaddingWrapper } from "@/components/padding-wrapper";
import { PortfolioPreview } from "@/components/portfolio";

export default function IndexPage() {
  return (
    <div className="flex min-h-svh flex-col">
      <Hero />
      <PaddingWrapper>
        <AboutPreview />
        <PortfolioPreview />
        <ContactPreview />
      </PaddingWrapper>
    </div>
  );
}
