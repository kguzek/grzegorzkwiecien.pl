import { getTranslations } from "next-intl/server";

import { HomepageHeading } from "../homepage";
import { Section } from "../section";
import { ContactDetails } from "./contact-details";
import { ContactForm } from "./contact-form";

export async function ContactPreview() {
  const t = await getTranslations("contact");

  return (
    <Section id="contact-preview">
      <HomepageHeading>{t("title")}</HomepageHeading>
      <ContactForm />
      <ContactDetails />
    </Section>
  );
}
