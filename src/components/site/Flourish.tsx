import flourishUrl from "@/assets/flourish-clear.webp";
const flourish = { url: flourishUrl };

// An engraved printer's flourish that closes one section of a page and opens
// the next. Its ground is transparent, so no white box shows while it fades in.
export function Flourish() {
  return (
    <img
      src={flourish.url}
      alt=""
      loading="lazy"
      width={1200}
      height={200}
      className="mx-auto block h-auto w-[min(88%,34rem)]"
    />
  );
}
