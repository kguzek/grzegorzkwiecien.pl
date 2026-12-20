import { useBrowserLocation } from "@/lib/use-browser-location";

import { ContactFormInner } from "./contact-form-inner";

export function ContactForm() {
  // The static document is shared by all query strings. Only the hydrated
  // form is interactive, and it starts with the linked painting prefilled.
  const location = useBrowserLocation();
  return <ContactFormInner key={location} location={location} />;
}
