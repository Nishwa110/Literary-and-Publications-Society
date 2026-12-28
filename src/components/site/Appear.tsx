import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { INTRO_DONE_EVENT, introDone, skipIntro } from "@/components/site/IntroCurtain";

// Fades a block up into place once it is on screen and the opening intro
// (if it is playing) has finished.
export function Appear({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (introDone || skipIntro()) {
      setReady(true);
      return;
    }
    const onDone = () => setReady(true);
    window.addEventListener(INTRO_DONE_EVENT, onDone);
    return () => window.removeEventListener(INTRO_DONE_EVENT, onDone);
  }, []);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={ready && inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
