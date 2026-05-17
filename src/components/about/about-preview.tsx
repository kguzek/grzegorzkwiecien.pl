import { getLocale } from "next-intl/server";

import { getAboutSections } from "@/api/get-about-sections";

import { Section } from "../section";
import { AboutSection } from "./about-section";

export async function AboutPreview() {
  const locale = await getLocale();
  const sections = await getAboutSections({ locale });

  return (
    <Section
      id="about"
      className="relative mt-4 flex flex-col items-center gap-10 pb-10 md:gap-30 lg:mt-16"
    >
      <AboutSection section={sections[1]} isPreview />
    </Section>
  );
}
