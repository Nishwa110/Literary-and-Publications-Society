import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

import logoLeft from "@/assets/logo-left.png";
import logoRight from "@/assets/logo-right.png";
import paperUrl from "@/assets/paper-texture.webp";
const paper = { url: paperUrl };
import { society } from "@/content/site";

const SEEN_KEY = "lps-intro-seen";
const TOTAL_MS = 5200; // 2.6s merge, 2s hold, 0.6s fade

// Tells the stage when the intro has left the screen.
export const INTRO_DONE_EVENT = "lps-intro-done";
export let introDone = false;

// Runs in <head> before the page paints: a visitor who already saw the intro
// this visit never sees the curtain flash on a reload. Static text, no input.
// The intro is skipped on a refresh and for anyone who has already had it in
// this tab. It counts as seen as soon as it starts, so refreshing halfway
// through does not replay it.
export const introSeenScript = `try{var r=performance.getEntriesByType("navigation")[0];var s=sessionStorage.getItem("${SEEN_KEY}");sessionStorage.setItem("${SEEN_KEY}","1");if(s||(r&&r.type==="reload")){window.__lpsSkipIntro=true;document.documentElement.setAttribute("data-intro-seen","")}}catch(e){}`;

export function skipIntro() {
  return (
    (window as { __lpsSkipIntro?: boolean }).__lpsSkipIntro === true ||
    document.documentElement.hasAttribute("data-intro-seen")
  );
}

// Opening curtain: the two halves of the logo slide in from left and right,
// meet, stay for two seconds, and the curtain lifts. Click or Esc skips it.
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
    introDone = true;
    window.dispatchEvent(new Event(INTRO_DONE_EVENT));
  }, []);

  useEffect(() => {
    if (skipIntro()) {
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

  // Each half is its own picture, cut down the middle of the mask: sad side
  // left, happy side right. They glide in and join.
  const half = (side: "left" | "right") => {
    const away = side === "left" ? "-60vw" : "60vw";
    return (
      <motion.img
        src={side === "left" ? logoLeft : logoRight}
        alt=""
        width={480}
        height={483}
        className="absolute inset-0 size-full"
        initial={reduceMotion ? { opacity: 0 } : { x: away }}
        animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
        transition={{ duration: 2.6, ease: [0.33, 0, 0.2, 1] }}
      />
    );
  };

  return (
    <motion.div
      className="intro-curtain fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center gap-8 overflow-hidden bg-cream"
      style={{ backgroundImage: `url(${paper.url})`, backgroundSize: "512px 512px" }}
      onClick={close}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: TOTAL_MS / 1000, times: [0, 4600 / TOTAL_MS, 1] }}
    >
      <div
        className="relative aspect-[480/483] w-[min(65vw,19rem)]"
        role="img"
        aria-label={`${society.shortName} logo`}
      >
        {half("left")}
        {half("right")}
      </div>
    </motion.div>
  );
}
