import flourish from "@/assets/flourish.webp.asset.json";

// An engraved printer's flourish that closes one section of a page and opens
// the next. Its white ground disappears into the paper beneath it.
export function Flourish() {
  return (
    <img
      src={flourish.url}
      alt=""
      loading="lazy"
      width={1200}
      height={200}
      className="mx-auto block h-auto w-[min(88%,34rem)] mix-blend-multiply"
    />
  );
}
