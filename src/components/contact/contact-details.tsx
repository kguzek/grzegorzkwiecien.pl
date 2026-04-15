import { getTranslations } from "next-intl/server";

import { Heading } from "../heading";
import { Section } from "../section";
import { ContactAddress } from "./contact-address";

export async function ContactDetails() {
  const t = await getTranslations("contact");

  return (
    <Section id="contact-details" className="mt-10">
      <Heading heading={t("contactDetails")} />
      <address className="mt-4 flex flex-col gap-4 not-italic lg:ml-32">
        <ContactAddress withIcons />
      </address>
    </Section>
  );
}
