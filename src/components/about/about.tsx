import { getLocale } from "next-intl/server";

import { getAboutSections } from "@/api/get-about-sections";

import { Section } from "../section";
import { AboutSection } from "./about-section";

export async function About() {
  const locale = await getLocale();
  const sections = await getAboutSections({ locale });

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
