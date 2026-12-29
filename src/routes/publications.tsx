import { createFileRoute } from "@tanstack/react-router";

import teamPicture from "@/assets/story-literary-still-life.webp";
import founderPicture from "@/assets/cabinet-inside-blue.webp";
import letter from "@/assets/letter-paper.webp";
import newsPicture from "@/assets/theatre-stage.webp";
import anthologyPicture from "@/assets/cabinet-crest-wreath.webp";
import { Appear } from "@/components/site/Appear";
import { Flourish } from "@/components/site/Flourish";
import { GiltTrim } from "@/components/site/GiltTrim";
import { PinnedPhoto } from "@/components/site/PinnedPhoto";

const title = "Publications — LPS, NED University";
const description =
  "The NEDian newspaper and the LPS Anthology, published at NED University, Karachi.";

export const Route = createFileRoute("/publications")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Publications,
});

// Placeholder answers: replace them with what she says in the interview.
const founderInterview = [
  "What motivated you to start it?",
  "What was the hardest part in the beginning?",
  "What is your favourite memory from it?",
  "What would you tell students who want to join?",
];

const eyebrow = "font-caption text-sm uppercase tracking-[0.25em]";

function Publications() {
  return (
    <main className="events-paper -mb-24 pb-24">
      <header className="px-4 pt-16 text-center">
        <Appear>
          <p className={`${eyebrow} text-maroon`}>From Our Press</p>
          <h1 className="mt-2 text-6xl text-midnight">Publications</h1>
        </Appear>
      </header>
      <Appear delay={0.2}>
        <Flourish />
      </Appear>

      {/* The newspaper is laid out as a front page. */}
      <section aria-labelledby="nedian" className="mx-auto max-w-5xl px-4 pt-10 pb-20 sm:px-6">
        <Appear delay={0.3}>
          <div className="relative isolate overflow-hidden px-6 py-10 text-ink shadow-cabinet sm:px-12">
            <img src={letter} alt="" className="absolute inset-0 -z-10 size-full object-cover" />
            <div className="border-b-4 border-double border-ink pb-4 text-center">
              <h2 id="nedian" className="text-5xl sm:text-7xl">
                NEDian
              </h2>
              <p className={`${eyebrow} mt-2`}>By NEDians, for NEDians</p>
            </div>
            <p
              className={`${eyebrow} flex flex-wrap justify-center gap-x-10 border-b border-ink py-3`}
            >
              <span>1 issue every 3 months</span>
              <span>A team of 25+ NED students</span>
            </p>

            <div className="mt-8 grid items-start gap-10 md:grid-cols-2">
              <div className="text-lg leading-loose">
                <p>
                  NEDian is our campus newspaper. It carries the stories of the university as its
                  students see them, from department life and society events to opinions, interviews
                  and creative writing.
                </p>
                <p className="mt-4">
                  Every issue is written, edited and designed by students, so anyone with a curious
                  mind and a good sentence has a place on its pages.
                </p>
              </div>
              <img
                src={newsPicture}
                alt="A stage lit by footlights"
                className="aspect-[4/3] w-full border border-ink/40 object-cover p-1"
              />
            </div>
            <figure className="mx-auto mt-10 max-w-2xl border-t border-ink pt-8">
              <img
                src={teamPicture}
                alt="The newspaper team"
                className="aspect-[16/9] w-full border border-ink/40 object-cover p-1"
              />
              <figcaption className="pt-3 text-center font-caption">
                Newspaper team (Tenure 20xx - 20yy)
              </figcaption>
            </figure>
          </div>
        </Appear>
      </section>

      <div className="brick-wall shadow-cabinet">
        <GiltTrim />
        <section aria-labelledby="anthology" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Appear>
            <p className={`${eyebrow} text-center text-cream`}>Every Year</p>
            <h2 id="anthology" className="mt-2 text-center text-5xl text-cream">
              LPS Anthology
            </h2>
          </Appear>
          <div className="mt-12 grid items-center gap-10 md:grid-cols-2">
            <Appear delay={0.2}>
              <PinnedPhoto
                src={founderPicture}
                alt="The founder of the LPS Anthology"
                caption="Her name, Founder (20xx)"
              />
            </Appear>
            <Appear delay={0.35}>
              <div className="relative isolate overflow-hidden shadow-paper">
                <img
                  src={letter}
                  alt=""
                  className="absolute inset-0 -z-10 size-full object-cover"
                />
                <div className="px-8 py-12 text-ink [text-shadow:none] sm:px-12">
                  <h3 className="text-center text-3xl">How it began</h3>
                  <dl className="mt-6 space-y-5">
                    {founderInterview.map((question) => (
                      <div key={question}>
                        <dt className="text-xl text-maroon">{question}</dt>
                        <dd className="mt-1 text-lg leading-relaxed">Her answer will come here.</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Appear>
          </div>

          <div className="on-wall py-10">
            <Flourish />
          </div>

          <div className="grid items-center gap-10 md:grid-cols-2">
            <Appear delay={0.2}>
              <PinnedPhoto src={anthologyPicture} alt="LPS Anthology" caption="LPS Anthology" />
            </Appear>
            <Appear delay={0.35}>
              <div className="relative isolate overflow-hidden shadow-paper">
                <img
                  src={letter}
                  alt=""
                  className="absolute inset-0 -z-10 size-full object-cover"
                />
                <div className="px-8 py-14 text-center text-xl leading-loose text-ink [text-shadow:none] sm:px-12">
                  <p>
                    Our yearly anthology gathers the poetry and prose of more than 20 students into
                    one book, a place where new voices are read and remembered.
                  </p>
                  <p className="mt-6 inline-block border-y border-gold px-6 py-2 font-caption text-sm uppercase tracking-widest text-maroon">
                    Free of cost
                  </p>
                </div>
              </div>
            </Appear>
          </div>
        </section>
        <GiltTrim />
      </div>
    </main>
  );
}
