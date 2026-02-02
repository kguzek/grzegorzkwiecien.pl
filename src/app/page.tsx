import { About } from "@/components/about";
import { Contact } from "@/components/contact/contact";
import { Hero } from "@/components/hero";
import { PaddingWrapper } from "@/components/padding-wrapper";
import { PortfolioPreview } from "@/components/portfolio";

export default function IndexPage() {
  return (
    <div className="flex min-h-svh flex-col">
      <Hero />
      <PaddingWrapper>
        <About />
        <PortfolioPreview />
        <Contact />
      </PaddingWrapper>
    </div>
  );
}
