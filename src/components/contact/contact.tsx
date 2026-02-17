import { PageTitle } from "../page-title";
import { Section } from "../section";
import { WIP } from "../wip";
import { ContactDetails } from "./contact-details";

export function Contact() {
  return (
    <Section id="contact">
      <PageTitle>Kontakt</PageTitle>
      <WIP />
      <ContactDetails />
    </Section>
  );
}
