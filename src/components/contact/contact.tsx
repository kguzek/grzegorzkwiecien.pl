import { getTranslations } from "next-intl/server";

import { PageTitle } from "../page-title";
import { Section } from "../section";
import { ContactDetails } from "./contact-details";
import { ContactForm } from "./contact-form";

export async function Contact() {
  const t = await getTranslations("contact");

  return (
    <Section id="contact">
      <PageTitle className="md:mb-4">{t("title")}</PageTitle>
      <ContactForm />
      <ContactDetails />
    </Section>
  );
}
