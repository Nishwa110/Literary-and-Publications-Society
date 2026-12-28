import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

import logo from "@/assets/lps-logo.webp.asset.json";
import paper from "@/assets/paper-texture.webp.asset.json";
import { society } from "@/content/site";

const SEEN_KEY = "lps-intro-seen";
const TOTAL_MS = 2400;

// Runs in <head> before the page paints: a visitor who already saw the intro
// this visit never sees the curtain flash on a reload. Static text, no input.
export const introSeenScript = `try{if(sessionStorage.getItem("${SEEN_KEY}"))document.documentElement.setAttribute("data-intro-seen","")}catch(e){}`;

// Opening curtain: the two halves of the logo slide in from left and right,
// meet, and the curtain lifts. Under three seconds, skippable, once per visit.
export function IntroCurtain() {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(true);

  const close = useCallback(() => {
    try {
      window.sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Storage can be blocked; the intro then simply plays again next load.
    }
    setOpen(false);
  }, []);

  useEffect(() => {
    if (document.documentElement.hasAttribute("data-intro-seen")) {
      setOpen(false);
      return;
    }
    const timer = window.setTimeout(close, TOTAL_MS);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [close]);

  if (!open) return null;

  const half = (side: "left" | "right") => (
    <motion.img
      src={logo.url}
      alt=""
      width={454}
      height={411}
      className="absolute inset-0 size-full"
      style={{ clipPath: side === "left" ? "inset(0 50% 0 0)" : "inset(0 0 0 50%)" }}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: side === "left" ? "-60vw" : "60vw" }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    />
  );

  return (
    <motion.div
      className="intro-curtain fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center gap-8 overflow-hidden bg-cream"
      style={{ backgroundImage: `url(${paper.url})`, backgroundSize: "512px 512px" }}
      onClick={close}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: TOTAL_MS / 1000, times: [0, 0.8, 1] }}
    >
      <div
        className="relative aspect-[454/411] w-[min(60vw,16rem)]"
        role="img"
        aria-label={`${society.shortName} logo`}
      >
        {half("left")}
        {half("right")}
      </div>
      <button
        type="button"
        onClick={close}
        className="font-caption text-sm uppercase tracking-widest text-maroon underline underline-offset-4"
      >
        Skip intro
      </button>
    </motion.div>
  );
}
