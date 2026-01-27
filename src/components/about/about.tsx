import { getAboutSections } from "@/api/get-about-sections";

import { AboutSection } from "./about-section";

export async function About() {
  const sections = await getAboutSections();

  return sections.map((section, sectionIndex) => (
    <AboutSection
      key={section.id}
      section={section}
      className={sectionIndex % 2 === 0 ? "lg:flex-row-reverse" : ""}
    />
  ));
}
