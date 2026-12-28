import { createFileRoute } from "@tanstack/react-router";

import { ComingChapter } from "@/components/site/ComingChapter";

export const Route = createFileRoute("/domains")({
  head: () => ({
    meta: [
      { title: "Domains — LPS, NED University" },
      { name: "description", content: "Domains at LPS, the Literary and Publication Society of NED University, Karachi." },
      { property: "og:title", content: "Domains — LPS, NED University" },
      { property: "og:description", content: "Domains at LPS, the Literary and Publication Society of NED University, Karachi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingChapter title="Domains" />,
});
