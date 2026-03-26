import { Mail, Phone } from "lucide-react";

import { CONTACT_DETAILS } from "@/constants";

import { ContactDetail } from "./contact-detail";

export function ContactAddress({ withIcons = true }: { withIcons?: boolean }) {
  return (
    <>
      <ContactDetail
        icon={withIcons ? Mail : null}
        href={`mailto:${CONTACT_DETAILS.email}`}
        label={CONTACT_DETAILS.email}
      />
      <ContactDetail
        icon={withIcons ? Phone : null}
        href={`tel:${CONTACT_DETAILS.phone.replaceAll(" ", "")}`}
        label={CONTACT_DETAILS.phone}
      />
      <ContactDetail
        icon={withIcons ? Phone : null}
        href={`tel:${CONTACT_DETAILS.phone.replaceAll(" ", "")}`}
        label="123"
      />
    </>
  );
}
