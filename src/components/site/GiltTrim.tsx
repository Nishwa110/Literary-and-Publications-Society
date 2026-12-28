import trim from "@/assets/gilt-trim.webp.asset.json";
import { cn } from "@/lib/utils";

// A strip of worn gilded moulding, repeated across its width.
export function GiltTrim({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("h-4 w-full bg-repeat-x sm:h-5", className)}
      style={{ backgroundImage: `url(${trim.url})`, backgroundSize: "auto 100%" }}
    />
  );
}
