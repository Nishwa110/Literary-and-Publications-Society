import { Reveal } from "@/components/home/Reveal";
import { Placeholder } from "@/components/site/Placeholder";
import { home } from "@/content/site";

// The definition, set as plain text on the page.
export function WhatIsLps() {
  const { title, intro, body } = home.whatIsLps;
  return (
    <section aria-labelledby="what-is-lps" className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <p className="text-center font-caption text-sm uppercase tracking-[0.25em] text-maroon">
        Prologue
      </p>
      <h2 id="what-is-lps" className="mt-2 text-5xl text-midnight">
        {title}
      </h2>
      <Reveal className="mt-8">
        <p className="font-display text-2xl leading-snug text-maroon sm:text-3xl">{intro}</p>
        <p className="mt-5 text-xl leading-relaxed text-ink">
          {body.placeholder ? <Placeholder>{body.text}</Placeholder> : body.text}
        </p>
      </Reveal>
    </section>
  );
}
