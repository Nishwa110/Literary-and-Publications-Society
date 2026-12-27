import { Reveal } from "@/components/home/Reveal";
import { Placeholder } from "@/components/site/Placeholder";
import storyImage from "@/assets/story-literary-still-life.webp.asset.json";
import { home } from "@/content/site";

export function OurStory() {
  return (
    <section aria-labelledby="our-story" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <p className="text-center font-caption text-sm uppercase tracking-[0.25em] text-maroon">
        Chapter the First
      </p>
      <h2 id="our-story" className="mt-2 text-center text-5xl text-midnight">
        Our Story
      </h2>
      <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] md:items-start">
        <div>
          <p className="text-lg leading-relaxed">
            <Placeholder>{home.storyIntro.text}</Placeholder>
          </p>
          <ol className="mt-12 border-l-2 border-gold/70 pl-8">
            {home.story.map((entry, index) => (
              <li key={index} className="relative pb-10 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[2.6rem] size-4 rounded-full border-2 border-gold bg-maroon"
                />
                <Reveal delay={index * 0.08}>
                  <p className="font-display text-2xl text-midnight">
                    <Placeholder>{entry.when}</Placeholder>
                  </p>
                  <p className="mt-2">
                    <Placeholder>{entry.text}</Placeholder>
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="md:pt-1">
          <figure className="mx-auto max-w-md border border-gold/70 bg-midnight p-3 shadow-paper">
            <img
              src={storyImage.url}
              alt="An open book, handwritten pages and a fountain pen on a lamplit library desk"
              loading="lazy"
              width={1152}
              height={1440}
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="pt-3 text-center font-caption text-sm text-cream">
              Areeb Khan, Founder of LPS
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
