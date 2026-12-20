import { useTranslations } from "use-intl";

import { PageTitle } from "../page-title";
import { Section } from "../section";
import { ContactDetails } from "./contact-details";
import { ContactForm } from "./contact-form";

export function Contact() {
  const t = useTranslations("contact");

  return (
    <Section id="contact">
      <PageTitle className="md:mb-4">{t("title")}</PageTitle>
      <ContactForm />
      <ContactDetails />
    </Section>
  );
}
