import { Mail, Phone } from "lucide-react";

import { CONTACT_DETAILS } from "@/constants";

import { Heading } from "../heading";
import { Section } from "../section";
import { ContactDetail } from "./contact-detail";

export function ContactDetails() {
  return (
    <Section id="contact-details" className="mt-10">
      <Heading heading="Dane kontaktowe" />
      <address className="mt-4 flex flex-col gap-4 not-italic lg:ml-32">
        <ContactDetail
          icon={Mail}
          href={`mailto:${CONTACT_DETAILS.email}`}
          label={CONTACT_DETAILS.email}
        />
        <ContactDetail
          icon={Phone}
          href={`tel:${CONTACT_DETAILS.phone.replaceAll(" ", "")}`}
          label={CONTACT_DETAILS.phone}
        />
      </address>
    </Section>
  );
}
