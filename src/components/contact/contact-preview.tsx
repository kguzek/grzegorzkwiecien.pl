import { HomepageHeading } from "../homepage";
import { Section } from "../section";
import { ContactDetails } from "./contact-details";
import { ContactForm } from "./contact-form";

export function ContactPreview() {
  return (
    <Section id="contact-preview">
      <HomepageHeading>Kontakt</HomepageHeading>
      <ContactForm />
      <ContactDetails />
    </Section>
  );
}
