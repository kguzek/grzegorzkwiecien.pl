import { HomepageHeading } from "../homepage";
import { Section } from "../section";
import { ContactDetails } from "./contact-details";

export function ContactPreview() {
  return (
    <Section id="contact-preview">
      <HomepageHeading>Kontakt</HomepageHeading>
      <ContactDetails />
    </Section>
  );
}
