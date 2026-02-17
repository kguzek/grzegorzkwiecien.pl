import { getAboutSections } from "@/api/get-about-sections";

import { Section } from "../section";
import { AboutSection } from "./about-section";

export async function AboutPreview() {
  const sections = await getAboutSections();

  return (
    <Section
      id="about"
      className="mt-4 flex flex-col items-center gap-10 pb-10 md:gap-30 lg:mt-16"
    >
      <AboutSection section={sections[0]} className="flex-row-reverse" />
    </Section>
  );
}
