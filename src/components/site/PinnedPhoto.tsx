// A straight photograph on aged paper, held up by a red thumbpin.
export function PinnedPhoto({
  src,
  alt = "",
  caption,
}: {
  src: string;
  alt?: string;
  caption?: string;
}) {
  return (
    <figure className="pinned-photo mx-auto max-w-lg">
      <img src={src} alt={alt} className="aspect-[4/3] w-full object-cover" />
      {caption && (
        <figcaption className="pt-3 text-center font-caption text-base">{caption}</figcaption>
      )}
    </figure>
  );
}
