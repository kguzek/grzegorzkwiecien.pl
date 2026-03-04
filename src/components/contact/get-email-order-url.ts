import { CONTACT_DETAILS } from "@/constants/contact-details";

import { ContactFormValues } from "./types";

export const getEmailOrderUrl = (values: ContactFormValues) => {
  const subject = "Zamówienie obrazu";
  const footer = [
    "Dane kontaktowe",
    `Adres e-mail: ${values.email}`,
    `Nr telefonu: ${values.phone}`,
  ].join("\n");
  return encodeURI(
    `mailto:${CONTACT_DETAILS.email}?subject=${subject}&body=${values.message}\n\n${footer}`,
  );
};
