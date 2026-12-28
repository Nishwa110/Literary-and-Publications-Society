// Site-wide content. Anything marked `placeholder: true` is waiting on real
// copy from LPS and is shown on the page with a visible "Placeholder" mark.

export const society = {
  shortName: "LPS",
  fullName: "Literary and Publication Society",
  home: "NED University, Karachi",
} as const;

export const navItems = [
  // `tall` is the book's height on the shelf, in rem.
  { to: "/domains", label: "Domains", spine: "oxblood", tall: 15 },
  { to: "/events", label: "Events", spine: "green", tall: 16.5 },
  { to: "/publications", label: "Publications", spine: "brown", tall: 17.5 },
  { to: "/contact", label: "Contact", spine: "green", tall: 15.5 },
  { to: "/recruitment", label: "Recruitment", spine: "oxblood", tall: 17 },
] as const;

export type SocialKey = "email" | "instagram" | "facebook" | "linkedin";

// href stays null until LPS supplies the real address; the seal then shows
// without a link rather than pointing somewhere made up.
export const socialLinks: ReadonlyArray<{ key: SocialKey; label: string; href: string | null }> = [
  { key: "email", label: "Email", href: "mailto:neduetlps@gmail.com" },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/lps_neduet/" },
  { key: "facebook", label: "Facebook", href: null },
  { key: "linkedin", label: "LinkedIn", href: null },
];

export const home = {
  // Taken from the LPS logo.
  tagline: { text: "Resurrecting Literature", placeholder: false },
  whatIsLps: {
    title: "What is LPS",
    intro: "The Literary and Publication Society of NED University, Karachi.",
    // Default wording, to be replaced with LPS's own description.
    body: {
      text: "LPS is the student society for literature and publishing at NED University. It brings together readers, writers, editors and performers, hosts literary events through the year and publishes its members' work.",
      placeholder: false,
    },
  },
  recruitment: {
    title: "Recruitment",
    body: { text: "Who can apply and when the current cycle opens.", placeholder: true },
    cta: "Open the application letter",
  },
  lettersCabinet: {
    open: "Open to see what our alumni say about us",
    close: "Close the cabinet",
  },
  storyIntro: {
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sodales ligula in libero. Nam nec ante, etiam vel augue.",
    placeholder: true,
  },
  story: [
    { when: "Year", text: "A milestone from the society's history." },
    { when: "Year", text: "A milestone from the society's history." },
    { when: "Year", text: "A milestone from the society's history." },
  ],
  letters: [
    { text: "A testimonial in the writer's own words.", from: "Name, role" },
    { text: "A testimonial in the writer's own words.", from: "Name, role" },
    { text: "A testimonial in the writer's own words.", from: "Name, role" },
    { text: "A testimonial in the writer's own words.", from: "Name, role" },
  ],
} as const;
