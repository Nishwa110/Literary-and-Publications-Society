import { Link } from "@tanstack/react-router";

import wood from "@/assets/cabinet-wood-panel.webp.asset.json";
import letter from "@/assets/letter-paper.webp.asset.json";
import { Reveal } from "@/components/home/Reveal";
import { GiltTrim } from "@/components/site/GiltTrim";
import { Placeholder } from "@/components/site/Placeholder";
import { home } from "@/content/site";

export function RecruitmentCall() {
  return (
    <section
      aria-labelledby="recruitment"
      className="relative isolate overflow-hidden bg-midnight shadow-cabinet"
    >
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
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <p className="text-center font-caption text-sm uppercase tracking-[0.25em] text-cream/85">
          Chapter the Second
        </p>
        <h2 id="recruitment" className="mt-2 text-center text-5xl text-cream">
          {home.recruitment.title}
        </h2>
        <Reveal className="mt-12">
          <div className="relative isolate overflow-hidden shadow-paper">
            <img
              src={letter.url}
              alt=""
              loading="lazy"
              width={800}
              height={1000}
              className="absolute inset-0 -z-10 size-full object-cover"
            />
            <div className="flex flex-col items-center gap-6 px-8 py-12 text-center text-ink sm:px-16">
              <p className="text-xl">
                <Placeholder>{home.recruitment.body.text}</Placeholder>
              </p>
              <Link
                to="/recruitment"
                className="bg-maroon px-6 py-3 font-caption text-sm uppercase tracking-widest text-cream shadow-paper transition-colors hover:bg-royal"
              >
                {home.recruitment.cta}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
      <GiltTrim />
    </section>
  );
}
