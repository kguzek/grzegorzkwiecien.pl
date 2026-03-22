import Image from "next/image";
import type { ComponentProps } from "react";

import facebookLogo from "@/assets/facebook-logo.svg";
import instagramLogo from "@/assets/instagram-logo.svg";
import { Link } from "@/components/link";
import { CONTACT_DETAILS } from "@/constants/contact-details";
import { cn } from "@/lib/utils";

const ICON_SIZE = 20;

export function FooterSocial({
  type,
  className,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & {
  type: keyof typeof CONTACT_DETAILS;
}) {
  return (
    <Link
      className={cn("p-2", className)}
      href={CONTACT_DETAILS[type]}
      {...props}
    >
      <Image
        src={type === "instagram" ? instagramLogo : facebookLogo}
        alt={`${type} logo`}
        width={ICON_SIZE}
        height={ICON_SIZE}
      />
    </Link>
  );
}
