import { useState } from "react";

import wood from "@/assets/recruitment-wood-blue.webp";

// Official uploads on YouTube. To add a ghazal, add a line here.
const ghazals = [
  { title: "Gulon Mein Rang Bhare", singer: "Mehdi Hassan", id: "6WbI-VuQzX8" },
  { title: "Kal Chaudhvin Ki Raat Thi", singer: "Jagjit Singh", id: "TtCN2kXoO7w" },
];
const spines = ["bg-maroon h-10", "bg-gilt h-8", "bg-midnight h-12", "bg-cream h-9", "bg-maroon h-11", "bg-gilt h-10"];

// Lives in the root layout, so music continues while the visitor changes pages.
export function GhazalPlayer() {
  const [open, setOpen] = useState(false);
  const [track, setTrack] = useState<(typeof ghazals)[number] | null>(null);
  const close = () => {
    setOpen(false);
    setTrack(null);
  };

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="fixed right-4 bottom-4 z-40 flex items-center gap-2 border-2 border-gilt bg-midnight py-2 pr-4 pl-2 font-caption text-sm text-cream shadow-cabinet">
        <span aria-hidden="true" className="cd size-9" />
        Play a ghazal
      </button>
    );
  }

  return (
    <aside aria-label="Ghazal player" style={{ backgroundImage: `url(${wood})` }} className="fixed right-3 bottom-3 z-40 max-h-[calc(100dvh-1.5rem)] w-64 overflow-y-auto border-4 border-gilt bg-midnight bg-cover p-3 text-cream shadow-cabinet">
      <div className="flex items-center justify-between">
        <p className="font-caption text-sm">The Ghazal Shelf</p>
        <button type="button" onClick={close} aria-label="Stop and close" className="px-2 text-xl">×</button>
      </div>
      <div aria-hidden="true" className="flex h-12 items-end justify-center gap-1 border-b-4 border-gilt">
        {spines.map((c, i) => (
          <span key={i} className={`w-4 ${c}`} />
        ))}
        <span className={`cd ml-3 size-12 ${track ? "cd-spin" : ""}`} />
      </div>
      {track && (
        <iframe
          key={track.id}
          title={`${track.title}, ${track.singer}`}
          src={`https://www.youtube-nocookie.com/embed/${track.id}?autoplay=1&playsinline=1`}
          allow="autoplay; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          className="mx-auto mt-3 block h-[200px] w-[224px] bg-black"
        />
      )}
      <ul className="mt-3 space-y-2">
        {ghazals.map((g) => (
          <li key={g.id}>
            <button type="button" onClick={() => setTrack(g)} aria-pressed={track?.id === g.id} className="w-full border border-gilt bg-cream px-3 py-2 text-left text-ink aria-pressed:bg-gilt">
              <span className="block leading-tight">{g.title}</span>
              <span className="font-caption text-xs">{g.singer}</span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
