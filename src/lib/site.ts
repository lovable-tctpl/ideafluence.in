export const site = {
  name: "Ideafluence",
  url: "https://ideafluence.in",
  tagline: "Ideas. Intelligence. Influence.",
  contactEmail: "ideafluence@trilokcloud.in",
  linkedinUrl: "https://www.linkedin.com/company/ideafluence",
  youtubeUrl: "https://www.youtube.com/@Ideafluence",
  instagramUrl: "https://www.instagram.com/ideafluence2027/",
  // Public Google Analytics measurement ID. The connected value wins inside Lovable; the
  // literal keeps the independent GitHub build tracking, where that variable is not set.
  analyticsMeasurementId:
    (import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY"] as string | undefined) ||
    "G-YR6P15R1F9",
  description:
    "Ideafluence is an independent media and knowledge platform exploring AI, intelligence, leadership, technology, business and society through thoughtful conversations and perspectives.",
};
export const navigation = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/dialogues", label: "Dialogues" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;
export const pillars = [
  [
    "Intelligence in Practice",
    "How AI and emerging technologies are built, implemented, deployed and used. What works, what fails and what we learn.",
  ],
  [
    "Leadership & Decisions",
    "Leadership through change, judgment, strategy, responsibility, transformation and uncertainty.",
  ],
  [
    "Intelligence & Innovation",
    "Research, technologies, architectures, discoveries and ideas shaping the next wave of innovation.",
  ],
  [
    "Humanity & Intelligence",
    "Technology, human intelligence, creativity, ethics, society, cognition and identity.",
  ],
  [
    "Intelligence Across Industries",
    "How AI and emerging technologies are changing BFSI, healthcare, manufacturing, mobility, education, retail, climate, agriculture and more.",
  ],
  [
    "Ideas, Perspectives & Futures",
    "Contrarian perspectives, philosophical questions, thought experiments, future scenarios and critical thinking.",
  ],
] as const;
export const principles = [
  "Substance over hype.",
  "Perspectives over prescriptions.",
  "Experience over speculation.",
];
/** The one public address of a page: the custom domain plus a trailing-slash path. */
export function pageUrl(path: string) {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean ? `${site.url}/${clean}/` : `${site.url}/`;
}
/**
 * Search and sharing details for a page. `shareImage` is the 1200x630 rendition of a picture
 * the page itself shows; pages without a picture leave it out.
 */
export function pageHead(
  title: string,
  description: string,
  path: string,
  shareImage?: string,
  type: "website" | "article" = "website",
) {
  const url = pageUrl(path);
  const image = shareImage ? `${site.url}${shareImage}` : null;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
      ...(image
        ? [
            { property: "og:image", content: image },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
/** "17 December 2026" in India time, so the server and every browser print the same day. */
export function formatDate(timestamp: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(timestamp));
}
/** Plain share links: nothing from these services loads until a visitor opens one. */
export function shareLinks(title: string, url: string) {
  const text = encodeURIComponent(title);
  const address = encodeURIComponent(url);
  return [
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${address}`,
      newTab: true,
    },
    { label: "WhatsApp", href: `https://wa.me/?text=${text}%20${address}`, newTab: true },
    { label: "Email", href: `mailto:?subject=${text}&body=${address}`, newTab: false },
  ];
}
export type Theme = "light" | "dark";
export function resolveTheme(saved: string | null, prefersDark: boolean): Theme {
  return saved === "light" || saved === "dark" ? saved : prefersDark ? "dark" : "light";
}
export function contactHref(
  email: string,
  name: string,
  reply: string,
  subject: string,
  message: string,
) {
  if (!email.trim()) return null;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${reply}`)}`;
}
