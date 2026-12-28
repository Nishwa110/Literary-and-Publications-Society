import { Facebook, Instagram, Linkedin, Mail, type LucideIcon } from "lucide-react";

import sealUrl from "@/assets/wax-seal.webp";
const seal = { url: sealUrl };
import type { socialLinks, SocialKey } from "@/content/site";

const socialIcons: Record<SocialKey, LucideIcon> = {
  email: Mail,
  instagram: Instagram,
  facebook: Facebook,
  linkedin: Linkedin,
};

// A maroon wax seal stamped with a contact icon. A seal whose address LPS has
// not supplied yet shows without a link instead of pointing somewhere made up.
export function WaxSeal({ link }: { link: (typeof socialLinks)[number] }) {
  const Icon = socialIcons[link.key];
  const face = (
    <>
      <img
        src={seal.url}
        alt=""
        loading="lazy"
        width={280}
        height={287}
        className="size-full object-contain"
      />
      <Icon className="absolute inset-0 m-auto size-6 text-cream/90" aria-hidden="true" />
    </>
  );
  const box = "relative block size-16 shrink-0 drop-shadow-lg";

  if (link.href === null) {
    return (
      <span
        className={`${box} opacity-80`}
        role="img"
        aria-label={`${link.label} (link to be added)`}
        title={`${link.label}: link to be added`}
        data-placeholder
      >
        {face}
      </span>
    );
  }
  return (
    <a
      href={link.href}
      aria-label={link.label}
      className={`${box} transition-transform hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
      {...(link.key === "email" ? {} : { target: "_blank", rel: "noreferrer" })}
    >
      {face}
    </a>
  );
}
