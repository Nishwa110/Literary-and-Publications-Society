import { createFileRoute } from "@tanstack/react-router";

import { ComingChapter } from "@/components/site/ComingChapter";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — LPS, NED University" },
      { name: "description", content: "Events at LPS, the Literary and Publication Society of NED University, Karachi." },
      { property: "og:title", content: "Events — LPS, NED University" },
      { property: "og:description", content: "Events at LPS, the Literary and Publication Society of NED University, Karachi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingChapter title="Events" />,
});
