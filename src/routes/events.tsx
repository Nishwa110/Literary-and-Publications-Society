import { createFileRoute } from "@tanstack/react-router";

import festivalPicture from "@/assets/story-literary-still-life.webp";
import crestPicture from "@/assets/cabinet-crest-wreath.webp";
import lampPicture from "@/assets/cabinet-door-blue.webp";
import curtainPicture from "@/assets/theatre-curtain.webp";
import letter from "@/assets/letter-paper.webp";
import picture from "@/assets/theatre-stage.webp";
import wood from "@/assets/recruitment-wood-blue.webp";
import { Appear } from "@/components/site/Appear";
import { GiltTrim } from "@/components/site/GiltTrim";
import { Flourish } from "@/components/site/Flourish";

const title = "Events — LPS, NED University";
const description = "Zawiya and Baad e Naubahar, the two main events of LPS, NED University.";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Events,
});

const eyebrow = "font-caption text-sm uppercase tracking-[0.25em]";

// Shown in this order; the closing ceremony stays last.
const sideEvents = [
  {
    name: "Intra Theatre",
    picture: curtainPicture,
    text: "Our own students take the stage. Teams write, rehearse and perform their plays, turning first-time performers into storytellers.",
  },
  {
    name: "Gosh e Ilm o Adab",
    picture: festivalPicture,
    text: "A quiet corner for knowledge and literature, where readers and writers meet to browse, discuss ideas and share the books they love.",
  },
  {
    name: "Photo Walk",
    picture: lampPicture,
    text: "Cameras in hand, participants wander and look closely, capturing the small stories hidden in light, faces and old walls.",
  },
  {
    name: "Collaborations Theatre",
    picture: picture,
    text: "Theatre made together. We join hands with other groups to bring fresh voices, ideas and performances to one stage.",
  },
  {
    name: "Closing Ceremony",
    picture: crestPicture,
    text: "The final curtain. We celebrate the winners, thank everyone who took part and close the season with memories to carry forward.",
  },
];

function Events() {
  return (
    <main>
      <header className="px-4 pt-16 text-center">
        <Appear>
          <p className={`${eyebrow} text-maroon`}>The Programme</p>
          <h1 className="mt-2 text-6xl text-midnight">Events</h1>
        </Appear>
      </header>
      <Appear delay={0.2}>
        <Flourish />
      </Appear>

      <section aria-labelledby="zawiya" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Appear delay={0.35}>
          <p className={`${eyebrow} text-center text-maroon`}>Open Mic</p>
          <h2 id="zawiya" className="mt-2 text-center text-5xl text-midnight">
            Zawiya
          </h2>
        </Appear>
        <div className="mt-12 grid items-center gap-10 md:grid-cols-2">
          <Appear delay={0.35}>
            <figure className="mx-auto max-w-lg border border-gold/70 bg-midnight p-3 shadow-paper">
              <img
                src={picture}
                alt="A stage lit by footlights"
                width={1792}
                height={1008}
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="pt-3 text-center font-caption text-sm text-cream">
                Zawiya Season X, Episode Y
              </figcaption>
            </figure>
          </Appear>
          <Appear className="text-center text-xl leading-loose" delay={0.35}>
            <p>
              Zawiya is our open mic session, where students recite poetry by their favourite poets
              or poetry they have written themselves.
            </p>
            <p className="mt-6 inline-block border-y border-gold px-6 py-2 font-caption text-sm uppercase tracking-widest text-maroon">
              Registrations: on the spot
            </p>
          </Appear>
        </div>
      </section>

      <section
        aria-labelledby="naubahar"
        className="relative isolate mt-12 overflow-hidden bg-midnight shadow-cabinet"
      >
        <img src={wood} alt="" className="absolute inset-0 -z-10 size-full object-cover" />
        <GiltTrim />
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Appear>
            <p className={`${eyebrow} text-center text-cream/85`}>Literary Festival</p>
            <h2 id="naubahar" className="mt-2 text-center text-5xl text-cream">
              Baad e Naubahar
            </h2>
          </Appear>
          <div className="mt-12 grid items-center gap-10 md:grid-cols-2">
            <Appear delay={0.2}>
              <div className="relative isolate overflow-hidden shadow-paper">
                <img
                  src={letter}
                  alt=""
                  className="absolute inset-0 -z-10 size-full object-cover"
                />
                <div className="flex flex-col items-center gap-8 px-8 py-12 text-center text-ink sm:px-12">
                  <p className="text-xl leading-loose">
                    Baad e Naubahar is our three-day literary festival, bringing together people
                    from all over Karachi to take part in seven competitions.
                  </p>
                  <dl className="flex justify-center gap-12">
                    {[
                      ["3", "Days"],
                      ["7", "Competitions"],
                    ].map(([number, label]) => (
                      <div key={label} className="flex flex-col-reverse">
                        <dt className="font-caption text-sm uppercase tracking-widest">{label}</dt>
                        <dd className="font-display text-6xl text-maroon">{number}</dd>
                      </div>
                    ))}
                  </dl>
                  <p>Registration is required before the festival.</p>
                  {/* Not linked yet: add the registration link here when it is ready. */}
                  <button
                    type="button"
                    className="bg-maroon px-6 py-3 font-caption text-sm uppercase tracking-widest text-cream shadow-paper transition-colors hover:bg-royal"
                  >
                    Click here to register
                  </button>
                </div>
              </div>
            </Appear>
            <Appear delay={0.35}>
              <figure className="mx-auto max-w-lg border border-gold/70 bg-midnight p-3 shadow-paper">
                <img
                  src={festivalPicture}
                  alt="An open book and fountain pen on a lamplit library desk"
                  width={1152}
                  height={1440}
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="pt-3 text-center font-caption text-sm text-cream">
                  Baad e Naubahar &rsquo;25
                </figcaption>
              </figure>
            </Appear>
          </div>
        </div>
        <GiltTrim />
      </section>
      <section aria-labelledby="side-events" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6">
        <Appear>
          <p className={`${eyebrow} text-center text-maroon`}>Also on the Programme</p>
          <h2 id="side-events" className="mt-2 text-center text-5xl text-midnight">
            Side Events
          </h2>
        </Appear>
        <div className="mt-16 flex flex-col gap-20">
          {sideEvents.map((event, index) => (
            <article key={event.name} className="grid items-center gap-10 md:grid-cols-2">
              {/* Picture and text swap sides from one event to the next. */}
              <Appear className={index % 2 ? "md:order-2" : ""}>
                <figure className="mx-auto max-w-lg border border-gold/70 bg-midnight p-3 shadow-paper">
                  <img
                    src={event.picture}
                    alt=""
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="pt-3 text-center font-caption text-sm text-cream">
                    {event.name}
                  </figcaption>
                </figure>
              </Appear>
              <Appear className="text-center">
                <h3 className="text-4xl text-midnight">{event.name}</h3>
                <p className="mt-5 text-xl leading-loose">{event.text}</p>
              </Appear>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
