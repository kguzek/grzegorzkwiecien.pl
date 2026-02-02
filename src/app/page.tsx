import { About } from "@/components/about";
import { Contact } from "@/components/contact/contact";
import { Hero } from "@/components/hero";
import { Portfolio } from "@/components/portfolio";

export default function IndexPage() {
  return (
    <div className="flex min-h-svh flex-col">
      <Hero />
      <div className="mt-4 px-4 tracking-tighter md:px-20 lg:px-38">
        <About />
        <Portfolio />
        <Contact />
      </div>
    </div>
  );
}
