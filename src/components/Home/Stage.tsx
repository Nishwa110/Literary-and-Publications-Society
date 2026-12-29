import { motion } from "motion/react";
import { useEffect, useState } from "react";

import curtainUrl from "@/assets/theatre-curtain.webp";
const curtain = { url: curtainUrl };
import stageUrl from "@/assets/theatre-stage.webp";
const stage = { url: stageUrl };
import { INTRO_DONE_EVENT, introDone, skipIntro } from "@/components/site/IntroCurtain";
import { home, society } from "@/content/site";

// The curtains stay closed until the intro has left the screen, so the
// visitor sees them part.
const AFTER_INTRO_MS = 400;
const NO_INTRO_MS = 600;

function Curtain({ side, open }: { side: "left" | "right"; open: boolean }) {
  const left = side === "left";
  return (
    <motion.div
      aria-hidden="true"
      data-curtain={side}
      className={`absolute inset-y-0 z-10 w-[51%] overflow-hidden shadow-cabinet ${left ? "left-0" : "right-0"}`}
      initial={false}
      animate={open ? { x: left ? "-101%" : "101%", opacity: 0 } : { x: "0%", opacity: 1 }}
      transition={{
        x: { duration: 1.9, ease: [0.65, 0, 0.35, 1] },
        opacity: { duration: 0.3, delay: open ? 1.7 : 0 },
      }}
    >
      <img
        src={curtain.url}
        alt=""
        width={800}
        height={1200}
        className={`absolute inset-0 size-full object-cover object-bottom ${left ? "" : "-scale-x-100"}`}
      />
    </motion.div>
  );
}

// The opening scene: closed theatre curtains part to reveal LPS lettered on
// the backdrop of the stage.
export function Stage() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let timer = 0;
    const openAfter = (ms: number) => {
      timer = window.setTimeout(() => setOpen(true), ms);
    };
    const onDone = () => openAfter(AFTER_INTRO_MS);
    if (introDone || skipIntro()) openAfter(NO_INTRO_MS);
    else window.addEventListener(INTRO_DONE_EVENT, onDone);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(INTRO_DONE_EVENT, onDone);
    };
  }, []);

  return (
    <section
      aria-labelledby="lps"
      data-curtains={open ? "open" : "closed"}
      className="relative isolate flex min-h-[30rem] items-center justify-center overflow-hidden bg-midnight sm:aspect-[16/9] sm:max-h-[86vh] sm:min-h-[34rem] sm:w-full"
    >
      <img
        src={stage.url}
        alt=""
        fetchPriority="high"
        width={1792}
        height={1008}
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <motion.div
        className="flex -translate-y-[12%] flex-col items-center px-6 text-center"
        initial={false}
        animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.9, delay: open ? 0.7 : 0, ease: "easeOut" }}
      >
        <h1
          id="lps"
          className="pl-[0.18em] text-8xl tracking-[0.18em] text-gilt sm:text-9xl lg:text-[11rem]"
        >
          {society.shortName}
        </h1>
        {home.tagline.placeholder ? null : (
          <p className="mt-2 font-body text-2xl text-cream italic sm:text-3xl">
            {home.tagline.text}
          </p>
        )}
        <p className="engraved mt-6 font-caption text-xs uppercase tracking-[0.25em] text-cream/85 sm:text-sm">
          {society.fullName}
        </p>
      </motion.div>
      <Curtain side="left" open={open} />
      <Curtain side="right" open={open} />
      <div className="film-grain pointer-events-none absolute inset-0 z-20" aria-hidden="true" />
    </section>
  );
}
