import { createFileRoute } from "@tanstack/react-router";

import { Letters } from "@/components/Home/Letters";
import { OurStory } from "@/components/Home/OurStory";
import { RecruitmentCall } from "@/components/Home/RecruitmentCall";
import { Shelf } from "@/components/Home/Shelf";
import { Stage } from "@/components/Home/Stage";
import { WhatIsLps } from "@/components/Home/WhatIsLps";
import { Flourish } from "@/components/site/Flourish";

const title = "LPS — Literary and Publication Society, NED University";
const description =
  "The home of LPS, the Literary and Publication Society of NED University, Karachi: domains, events, publications and recruitment.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Stage />
      <WhatIsLps />
      <Flourish />
      <OurStory />
      <RecruitmentCall />
      <Letters />
      <Flourish />
      <Shelf />
    </main>
  );
}
