import { createFileRoute } from "@tanstack/react-router";

import { ComingChapter } from "@/components/site/ComingChapter";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — LPS, NED University" },
      { name: "description", content: "Contact at LPS, the Literary and Publication Society of NED University, Karachi." },
      { property: "og:title", content: "Contact — LPS, NED University" },
      { property: "og:description", content: "Contact at LPS, the Literary and Publication Society of NED University, Karachi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingChapter title="Contact" />,
});
