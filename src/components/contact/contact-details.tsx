import { useTranslations } from "use-intl";

import { Heading } from "../heading";
import { Section } from "../section";
import { ContactAddress } from "./contact-address";

export function ContactDetails() {
  const t = useTranslations("contact");

  return (
    <Section id="contact-details" className="mt-10">
      <Heading heading={t("contactDetails")} />
      <address className="mt-4 flex flex-col gap-4 not-italic lg:ml-32">
        <ContactAddress withIcons />
      </address>
    </Section>
  );
}
