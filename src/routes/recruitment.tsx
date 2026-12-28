import { createFileRoute } from "@tanstack/react-router";

import { ComingChapter } from "@/components/site/ComingChapter";

export const Route = createFileRoute("/recruitment")({
  head: () => ({
    meta: [
      { title: "Recruitment — LPS, NED University" },
      { name: "description", content: "Recruitment at LPS, the Literary and Publication Society of NED University, Karachi." },
      { property: "og:title", content: "Recruitment — LPS, NED University" },
      { property: "og:description", content: "Recruitment at LPS, the Literary and Publication Society of NED University, Karachi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingChapter title="Recruitment" />,
});
