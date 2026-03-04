import { PageTitle } from "../page-title";
import { Section } from "../section";
import { ContactDetails } from "./contact-details";
import { ContactForm } from "./contact-form";

export function Contact() {
  return (
    <Section id="contact">
      <PageTitle>Kontakt</PageTitle>
      <ContactForm />
      <ContactDetails />
    </Section>
  );
}
