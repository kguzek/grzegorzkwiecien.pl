import Link from "next/link";

import { Bar } from "../bar";
import { ContactAddress } from "../contact/contact-address";
import { PaddingWrapper } from "../padding-wrapper";
import { FooterLink } from "./footer-link";
import { FooterSocial } from "./footer-social";
import { ScrollToTop } from "./scroll-to-top";

export function Footer() {
  return (
    <footer className="mt-10 w-full">
      <Bar full />
      <PaddingWrapper className="flex flex-col gap-2 pt-4 font-normal">
        <h3 className="text-xl font-semibold lg:text-3xl">Grzegorz Kwiecień</h3>
        <div className="grid w-full grid-cols-1 justify-between gap-4 sm:grid-cols-2 md:grid-cols-[3fr_2fr_auto]">
          <address className="not-italic">
            <ContactAddress withIcons={false} />
            <div className="-ml-2 flex">
              <FooterSocial type="instagram" />
              <FooterSocial type="facebook" />
            </div>
          </address>
          <div className="flex flex-col">
            <FooterLink href="/contact" label="Kontakt" />
            <FooterLink href="/terms-of-service" label="Regulamin" />
            <FooterLink href="/privacy-policy" label="Polityka prywatności" />
          </div>
          <div className="sm:order-4 md:order-[unset]">
            <ScrollToTop />
          </div>
          <div className="flex max-md:flex-col sm:order-3 md:order-[unset] md:col-span-3 md:gap-10">
            <p>Copyright &copy; 2026 Grzegorz Kwiecień</p>
            <div>
              Projekt:{" "}
              <Link href="https://www.instagram.com/basiiiikkkk/">
                Basia Cząstkiewicz
              </Link>
            </div>
            <div>
              Wykonanie:{" "}
              <Link href="https://www.guzek.uk?ref=grzegorzkwiecien">
                Konrad Guzek
              </Link>
            </div>
          </div>
        </div>
      </PaddingWrapper>
    </footer>
  );
}
