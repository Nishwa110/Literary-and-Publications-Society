import { motion } from "motion/react";
import type { ReactNode } from "react";

import crest from "@/assets/cabinet-crest-wreath.webp.asset.json";
import pull from "@/assets/cabinet-door-pull.webp.asset.json";
import wood from "@/assets/cabinet-wood-panel.webp.asset.json";
import { GiltTrim } from "@/components/site/GiltTrim";

const CREST_HEIGHT = 586;
// How tall the cabinet stands while its doors are shut.
const CLOSED_HEIGHT = "26rem";

function Door({ side, open, onOpen }: { side: "left" | "right"; open: boolean; onOpen: () => void }) {
  const left = side === "left";
  return (
    <motion.div
      aria-hidden="true"
      data-door={side}
      onClick={onOpen}
      className={`absolute inset-y-0 z-20 w-1/2 cursor-pointer overflow-hidden shadow-cabinet ${
        left ? "left-0 origin-left" : "right-0 origin-right"
      } ${open ? "pointer-events-none" : ""}`}
      style={{ transformPerspective: 1600 }}
      initial={false}
      animate={open ? { rotateY: left ? -100 : 100, opacity: 0 } : { rotateY: 0, opacity: 1 }}
      transition={{
        rotateY: { duration: 1.3, ease: [0.4, 0, 0.2, 1] },
        opacity: { duration: 0.45, delay: open ? 0.85 : 0 },
      }}
    >
      <img
        src={wood.url}
        alt=""
        loading="lazy"
        width={1536}
        height={1024}
        className={`absolute inset-0 size-full object-cover ${left ? "" : "-scale-x-100"}`}
      />
      <img
        src={pull.url}
        alt=""
        loading="lazy"
        width={200}
        height={392}
        className={`absolute top-52 h-24 w-auto -translate-y-1/2 drop-shadow-lg sm:h-32 ${
          left ? "right-3 sm:right-6" : "left-3 sm:left-6"
        }`}
      />
    </motion.div>
  );
}

// A carved cabinet under a gilt crest. Its two doors stay shut until the
// visitor opens them; what stands inside cannot be reached while they are.
export function Cabinet({
  id,
  open,
  onOpen,
  children,
}: {
  id: string;
  open: boolean;
  onOpen: () => void;
  children: ReactNode;
}) {
  return (
    <div>
      <img
        src={crest.url}
        alt=""
        loading="lazy"
        width={1200}
        height={CREST_HEIGHT}
        className="relative z-10 mx-auto -mb-px block h-auto w-[min(80%,30rem)]"
      />
      <div className="relative isolate rounded-sm bg-midnight shadow-cabinet">
        <GiltTrim />
        <motion.div
          className="relative overflow-hidden"
          initial={false}
          animate={{ height: open ? "auto" : CLOSED_HEIGHT }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        >
          <div id={id} inert={!open} className="relative isolate">
            <img
              src={wood.url}
              alt=""
              loading="lazy"
              width={1536}
              height={1024}
              className="absolute inset-0 -z-10 size-full object-cover brightness-[0.6]"
            />
            <div className="lamp-light absolute inset-0 -z-10" aria-hidden="true" />
            {children}
            <div className="film-grain pointer-events-none absolute inset-0" aria-hidden="true" />
          </div>
          <Door side="left" open={open} onOpen={onOpen} />
          <Door side="right" open={open} onOpen={onOpen} />
        </motion.div>
        <GiltTrim />
      </div>
    </div>
  );
}
