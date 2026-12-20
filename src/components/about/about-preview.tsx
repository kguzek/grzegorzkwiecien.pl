import type { AboutSectionData } from "@/types/backend";

import { Section } from "../section";
import { AboutSection } from "./about-section";

export function AboutPreview({ sections }: { sections: AboutSectionData[] }) {
  const preview = sections[1] ?? sections[0];
  if (!preview) return null;

  return (
    <Section
      id="about"
      className="relative mt-4 flex flex-col items-center gap-10 pb-10 md:gap-30 lg:mt-16"
    >
      <AboutSection section={preview} isPreview />
    </Section>
  );
}
