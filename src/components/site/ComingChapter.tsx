import { Link } from "@tanstack/react-router";

import { Placeholder } from "@/components/site/Placeholder";

// Stand-in for pages that are built after the Home page is approved.
export function ComingChapter({ title }: { title: string }) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center gap-6 px-4 py-24 text-center">
      <h1 className="text-5xl text-midnight">{title}</h1>
      <Placeholder>This page will be designed once the Home page is approved.</Placeholder>
      <Link to="/" className="font-caption text-sm uppercase tracking-widest text-maroon underline underline-offset-4">
        Back to the cabinet
      </Link>
    </main>
  );
}
