import { createFileRoute } from "@tanstack/react-router";

import { ComingChapter } from "@/components/site/ComingChapter";

export const Route = createFileRoute("/publications")({
  head: () => ({
    meta: [
      { title: "Publications — LPS, NED University" },
      { name: "description", content: "Publications at LPS, the Literary and Publication Society of NED University, Karachi." },
      { property: "og:title", content: "Publications — LPS, NED University" },
      { property: "og:description", content: "Publications at LPS, the Literary and Publication Society of NED University, Karachi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingChapter title="Publications" />,
});
