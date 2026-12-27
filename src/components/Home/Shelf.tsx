import type { CSSProperties } from "react";

import wood from "@/assets/cabinet-wood-panel.webp.asset.json";
import { BookSpine, SpineLeather, type SpineColour } from "@/components/home/BookSpine";
import { GiltTrim } from "@/components/site/GiltTrim";
import { navItems } from "@/content/site";

// Untitled books that fill the rest of the shelf, listed outward from the
// titled ones: [colour, height in rem, thickness in rem].
const fillers: ReadonlyArray<readonly [SpineColour, number, number]> = [
  ["brown", 14, 2.6],
  ["green", 16, 3.2],
  ["oxblood", 13, 2.4],
  ["brown", 17, 3.6],
  ["oxblood", 15, 2.8],
  ["green", 13.5, 2.4],
  ["brown", 16.5, 3.2],
  ["oxblood", 14.5, 3],
  ["green", 17, 2.6],
  ["brown", 13, 3.4],
  ["oxblood", 16, 2.6],
  ["green", 15, 3.2],
  ["brown", 14, 2.4],
  ["oxblood", 17, 3.4],
  ["green", 14.5, 2.8],
  ["brown", 16, 3],
  ["oxblood", 13.5, 2.6],
  ["green", 16.5, 3.4],
];

function Fillers({ side }: { side: "left" | "right" }) {
  const books = side === "left" ? [...fillers].reverse() : fillers;
  return (
    <div aria-hidden="true" className="flex shrink-0 items-end gap-1.5 sm:gap-2.5">
      {books.map(([colour, tall, thick], index) => (
        <span
          key={index}
          className="relative block w-(--book-thick) shrink-0 shadow-paper brightness-75"
          style={{ height: `${tall}rem`, "--book-thick": `${thick}rem` } as CSSProperties}
        >
          <SpineLeather colour={colour} tall={tall} />
        </span>
      ))}
    </div>
  );
}

// "Explore more": a bookshelf across the full width of the page. The titled
// books in the middle lead to the site's pages; the rest only fill the shelf.
export function Shelf() {
  return (
    <section aria-labelledby="explore-more" className="pt-20">
      <p className="text-center font-caption text-sm uppercase tracking-[0.25em] text-maroon">
        The Library
      </p>
      <h2 id="explore-more" className="mt-2 px-4 text-center text-5xl text-midnight">
        Explore more
      </h2>
      <div className="relative isolate mt-10 overflow-hidden bg-midnight shadow-cabinet">
        <img
          src={wood.url}
          alt=""
          loading="lazy"
          width={1536}
          height={1024}
          className="absolute inset-0 -z-10 size-full object-cover brightness-[0.6]"
        />
        <div className="lamp-light absolute inset-0 -z-10" aria-hidden="true" />
        <GiltTrim />
        <div className="flex items-end justify-center gap-1.5 pt-12 sm:gap-2.5">
          <Fillers side="left" />
          <nav aria-label="Explore more" className="shrink-0">
            <ul className="flex items-end gap-1.5 [--book-thick:3.25rem] sm:gap-2.5 sm:[--book-thick:4.5rem]">
              {navItems.map((item) => (
                <li key={item.to}>
                  <BookSpine item={item} tall={item.tall} />
                </li>
              ))}
            </ul>
          </nav>
          <Fillers side="right" />
        </div>
        <GiltTrim />
      </div>
    </section>
  );
}
