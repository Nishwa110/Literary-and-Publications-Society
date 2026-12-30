import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { Flourish } from "@/components/site/Flourish";
import wood from "@/assets/recruitment-wood-blue.webp";

import berries from "@/assets/gallery/berries.webp";
import fruit from "@/assets/gallery/fruit.webp";
import oranges from "@/assets/gallery/oranges.webp";
import roses from "@/assets/gallery/roses.webp";

const title = "Domains — LPS, NED University";
const description = "The eleven domains of LPS, the Literary and Publication Society of NED University.";

export const Route = createFileRoute("/domains")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Domains,
});

const domains = [
  "English Literature", "Urdu Literature", "Newspaper Wing", "Theatre Wing",
  "Visuals and Cinematics", "Creativity", "Graphics", "Promotions",
  "Event Management", "Corporate Affairs", "Digital Media and Content Strategy",
];

// Stand-in pictures, reused in turn. Replace with one photo per domain.
const pictures = [fruit, berries, roses, oranges];

const lorem =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio praesent libero. Sed cursus ante dapibus diam, sed nisi nulla quis sem at nibh elementum.";

const slug = (name: string) => name.toLowerCase().replaceAll(" ", "-");

function Frame({ picture, className = "" }: { picture: string; className?: string }) {
  return (
    <figure className={`gold-frame ${className}`}>
      <img src={picture} alt="" className="aspect-[6/5] w-full object-cover" />
    </figure>
  );
}

// One wall of the gallery. The frame swings level and its light comes on when scrolled to.
function Exhibit({ name, picture, index }: { name: string; picture: string; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(false);
  const flip = index % 2 === 1;
  // Walls rotate: parchment, blue cabinet wood, maroon damask.
  const room = index % 3;
  const wall = ["text-midnight", "bg-midnight bg-cover text-cream", "damask text-cream"][room];
  const heading = room === 0 ? "font-display text-maroon" : "gold-type";
  const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"][index];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setLit(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id={slug(name)} ref={ref} data-lit={lit} style={room === 1 ? { backgroundImage: `url(${wood})` } : undefined} className={`exhibit picture-rail ${wall}`}>
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-20 md:grid-cols-2">
        <div className={flip ? "md:order-2" : ""}>
          <span aria-hidden="true" className="mb-4 grid size-14 place-items-center rounded-full border-4 border-double border-gilt bg-maroon font-caption text-cream shadow-paper">{roman}</span>
          <h2 className={`${heading} text-5xl md:text-6xl`}>{name}</h2>
          <Flourish />
          <p className="max-w-prose">{lorem}</p>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <div aria-hidden="true" className="picture-light pointer-events-none absolute -inset-x-20 -top-16 h-full" />
          <div className="hanging relative">
            <Frame picture={picture} />
            <p className="mx-auto mt-5 w-fit bg-gilt px-4 py-1 text-center font-caption text-sm text-ink">{name}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Domains() {
  return (
    <main className="overflow-x-clip">
      <header style={{ backgroundImage: `url(${wood})` }} className="bg-midnight bg-cover pb-16 text-center">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 pt-16">
          <Frame picture={fruit} className="hero-frame w-[30%]" />
          <div aria-hidden="true" className="gold-frame hero-frame aspect-[16/10] w-[28%]" style={{ backgroundColor: "#000" }} />
          <Frame picture={berries} className="hero-frame w-[30%]" />
        </div>
        <h1 className="gold-type mt-8 text-7xl md:text-9xl">Domains</h1>
        <p className="script relative -mt-6 text-5xl text-gilt md:-mt-6 md:text-7xl">of LPS</p>
        <nav aria-label="Domains" className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3 px-4">
          {domains.map((name) => (
            <a key={name} href={`#${slug(name)}`} className="gold-pill">
              {name}
            </a>
          ))}
        </nav>
      </header>
      {domains.map((name, i) => (
        <Exhibit key={name} name={name} index={i} picture={pictures[i % pictures.length]!} />
      ))}
    </main>
  );
}
