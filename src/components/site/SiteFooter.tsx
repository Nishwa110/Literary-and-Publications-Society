import { Link } from "@tanstack/react-router";

import wood from "@/assets/cabinet-wood-panel.webp.asset.json";
import { GiltTrim } from "@/components/site/GiltTrim";
import { WaxSeal } from "@/components/site/WaxSeal";
import { navItems, socialLinks, society } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="relative isolate mt-24 overflow-hidden bg-midnight text-cream">
      <img
        src={wood.url}
        alt=""
        loading="lazy"
        width={1536}
        height={1024}
        className="absolute inset-0 -z-10 size-full object-cover opacity-70"
      />
      <GiltTrim />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-12 text-center sm:px-6">
        <p className="engraved font-display text-4xl text-cream">{society.shortName}</p>
        <p className="engraved font-caption text-sm uppercase tracking-[0.2em] text-cream/85">
          {society.fullName} · {society.home}
        </p>
        <ul className="flex items-center justify-center gap-3" aria-label="Contact LPS">
          {socialLinks.map((link) => (
            <li key={link.key}>
              <WaxSeal link={link} />
            </li>
          ))}
        </ul>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="engraved font-caption text-sm uppercase tracking-widest text-cream/80 transition-colors hover:text-gilt"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <GiltTrim />
    </footer>
  );
}
