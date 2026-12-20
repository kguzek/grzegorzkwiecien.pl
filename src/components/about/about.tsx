import type { AboutSectionData } from "@/types/backend";

import { Section } from "../section";
import { AboutSection } from "./about-section";

export function About({ sections }: { sections: AboutSectionData[] }) {
  return (
    <Section
      id="about"
      className="mt-4 flex flex-col items-center gap-10 pb-10 md:gap-30 lg:mt-16"
    >
      {sections.map((section, sectionIndex) => (
        <AboutSection
          key={section.id}
          section={section}
          className={sectionIndex % 2 === 0 ? "lg:flex-row-reverse" : ""}
        />
      ))}
    </Section>
  );
}
