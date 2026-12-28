import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";

import logoUrl from "@/assets/lps-logo.webp";
const logo = { url: logoUrl };
import { GiltTrim } from "@/components/site/GiltTrim";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navItems, society } from "@/content/site";

const linkClass =
  "font-caption text-sm uppercase tracking-widest transition-colors hover:text-maroon";

export function SiteHeader() {
  return (
    <header className="bg-parchment/80 text-midnight">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={`${society.shortName} home`}>
          <img src={logo.url} alt="" width={454} height={411} className="h-11 w-auto shrink-0" />
          <span className="font-display text-2xl">{society.shortName}</span>
          <span className="hidden truncate font-caption text-xs uppercase tracking-widest text-ink/70 sm:inline">
            {society.fullName}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={linkClass}
              activeProps={{ className: "text-maroon" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Sheet>
          <SheetTrigger
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-sm border border-gold text-midnight md:hidden"
            aria-label="Open menu"
          >
            <Menu className="size-5" aria-hidden="true" />
          </SheetTrigger>
          <SheetContent side="right" className="border-gold/40 bg-midnight text-cream">
            <SheetTitle className="font-display text-2xl text-gilt">Contents</SheetTitle>
            <nav aria-label="Main" className="mt-6 flex flex-col gap-5">
              {navItems.map((item) => (
                <Link key={item.to} to={item.to} className={`${linkClass} text-cream hover:text-gilt`}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
      <GiltTrim className="h-2 sm:h-2" />
    </header>
  );
}
