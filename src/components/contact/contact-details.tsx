import { Heading } from "../heading";
import { Section } from "../section";
import { ContactAddress } from "./contact-address";

export function ContactDetails() {
  return (
    <Section id="contact-details" className="mt-10">
      <Heading heading="Dane kontaktowe" />
      <address className="mt-4 flex flex-col gap-4 not-italic lg:ml-32">
        <ContactAddress withIcons />
      </address>
    </Section>
  );
}
