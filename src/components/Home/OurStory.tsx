import { Reveal } from "@/components/home/Reveal";
import storyImageUrl from "@/assets/story-literary-still-life.webp";
const storyImage = { url: storyImageUrl };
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
      <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] md:items-center">
        <p className="text-center text-xl leading-loose">{home.storyIntro}</p>

        <Reveal className="md:pt-1">
          <figure className="mx-auto max-w-md border border-gold/70 bg-midnight p-3 shadow-paper">
            <img
              src={storyImage.url}
              alt="An open book, handwritten pages and a fountain pen on a lamplit library desk"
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
