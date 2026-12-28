import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

// Marks copy that is waiting on real content from LPS, so nothing invented
// can be mistaken for the society's own words.
export function Placeholder({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      data-placeholder
      className={cn(
        "inline-block border border-dashed border-maroon/70 px-1.5 py-0.5 font-caption text-[0.72em] leading-snug text-maroon",
        className,
      )}
    >
      <span className="uppercase tracking-wider">Placeholder</span> · {children}
    </span>
  );
}
