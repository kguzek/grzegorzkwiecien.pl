import { useTranslations } from "use-intl";

import { HomepageHeading } from "../homepage";
import { Section } from "../section";
import { ContactDetails } from "./contact-details";
import { ContactForm } from "./contact-form";

export function ContactPreview() {
  const t = useTranslations("contact");

  return (
    <Section id="contact-preview">
      <HomepageHeading>{t("title")}</HomepageHeading>
      <ContactForm />
      <ContactDetails />
    </Section>
  );
}
