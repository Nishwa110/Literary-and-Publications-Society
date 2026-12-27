import { useState } from "react";

import letter from "@/assets/letter-paper.webp.asset.json";
import { Cabinet } from "@/components/home/Cabinet";
import { Placeholder } from "@/components/site/Placeholder";
import { home } from "@/content/site";

const tilts = ["lg:-rotate-2", "lg:rotate-1", "lg:-rotate-1"];
const INTERIOR_ID = "letters-cabinet";

// "Letters to LPS": a cabinet the visitor opens to read what alumni wrote.
export function Letters() {
  const [open, setOpen] = useState(false);

  return (
    <section aria-labelledby="letters" className="mx-auto max-w-6xl px-3 py-20 sm:px-6">
      <p className="text-center font-caption text-sm uppercase tracking-[0.25em] text-maroon">
        From the Post
      </p>
      <h2 id="letters" className="mt-2 text-center text-5xl text-midnight">
        Letters to LPS
      </h2>
      <div className="mt-6 mb-8 flex justify-center">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={INTERIOR_ID}
          onClick={() => setOpen((value) => !value)}
          className="bg-maroon px-6 py-3 text-center font-caption text-sm uppercase tracking-widest text-cream shadow-paper transition-colors hover:bg-midnight"
        >
          {open ? home.lettersCabinet.close : home.lettersCabinet.open}
        </button>
      </div>

      <Cabinet id={INTERIOR_ID} open={open} onOpen={() => setOpen(true)}>
        <ul className="grid gap-8 px-5 py-10 sm:grid-cols-2 sm:px-10 sm:py-14 lg:grid-cols-3">
          {home.letters.map((entry, index) => (
            <li key={index} className={tilts[index % tilts.length]}>
              <figure className="relative mx-auto aspect-[4/5] w-full max-w-sm shadow-paper">
                <img
                  src={letter.url}
                  alt=""
                  loading="lazy"
                  width={800}
                  height={1000}
                  className="absolute inset-0 size-full"
                />
                <div className="absolute inset-0 flex flex-col px-[13%] py-[12%] text-ink">
                  <p className="font-caption text-xs uppercase tracking-widest text-maroon">
                    Letter No. {index + 1}
                  </p>
                  <blockquote className="mt-6 grow text-xl leading-relaxed italic">
                    <Placeholder className="not-italic">{entry.text}</Placeholder>
                  </blockquote>
                  <figcaption className="text-right">
                    <Placeholder>{entry.from}</Placeholder>
                  </figcaption>
                </div>
              </figure>
            </li>
          ))}
        </ul>
      </Cabinet>
    </section>
  );
}
