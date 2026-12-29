import { Link } from "@tanstack/react-router";
import type { CSSProperties, ReactNode } from "react";

import spineBrownUrl from "@/assets/spine-brown.webp";
const spineBrown = { url: spineBrownUrl };
import spineGreenUrl from "@/assets/spine-green.webp";
const spineGreen = { url: spineGreenUrl };
import spineOxbloodUrl from "@/assets/spine-oxblood.webp";
const spineOxblood = { url: spineOxbloodUrl };
import type { navItems } from "@/content/site";

type NavItem = (typeof navItems)[number];
export type SpineColour = NavItem["spine"];

const spines: Record<SpineColour, string> = {
  oxblood: spineOxblood.url,
  green: spineGreen.url,
  brown: spineBrown.url,
};

// The leather of a book standing upright. The spine artwork is a 1200x400
// horizontal strip with tooled bands in the outer 250px of each end, so it is
// laid out lengthways and turned a quarter: the ends keep their shape and only
// the plain leather between them stretches to the book's height.
// `tall` is the book's height in rem; thickness comes from --book-thick.
export function SpineLeather({
  colour,
  tall,
  children,
}: {
  colour: SpineColour;
  tall: number;
  children?: ReactNode;
}) {
  return (
    <span
      className="absolute top-0 left-full flex h-(--book-thick) origin-top-left rotate-90 items-center justify-center"
      style={
        {
          width: `${tall}rem`,
          borderStyle: "solid",
          borderWidth: "0 calc(var(--book-thick) * 0.625)",
          borderImage: `url(${spines[colour]}) 0 250 fill / 0 calc(var(--book-thick) * 0.625) stretch`,
        } as CSSProperties
      }
    >
      {children}
    </span>
  );
}

// A titled book that leads to one of the site's pages.
export function BookSpine({ item, tall }: { item: NavItem; tall: number }) {
  return (
    <Link
      to={item.to}
      aria-label={item.label}
      className="relative block w-(--book-thick) shrink-0 shadow-paper transition-transform duration-300 ease-out hover:-translate-y-4 focus-visible:-translate-y-4 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0"
      style={{ height: `${tall}rem` }}
    >
      <SpineLeather colour={item.spine} tall={tall}>
        <span className="font-display text-base tracking-[0.14em] whitespace-nowrap text-gilt uppercase sm:text-xl">
          {item.label}
        </span>
      </SpineLeather>
    </Link>
  );
}
