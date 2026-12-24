// Editorial articles supplied and approved for publication.
// Relative imports only: vite.config.ts reads this file to prerender every article page.
import articleImage from "../assets/environmental-resilience.webp.asset.json";
import articleImageSmall from "../assets/environmental-resilience-768.webp.asset.json";
import shareImage from "../assets/environmental-resilience-share.jpg.asset.json";

export type InsightSection = {
  title: string;
  paragraphs: string[];
};

export type Insight = {
  slug: string;
  title: string;
  deck: string;
  excerpt: string;
  metaDescription: string;
  category: "AI & Intelligence" | "Leadership" | "Technology" | "Business" | "Society";
  image: { url: string; smallUrl: string; alt: string; width: number; height: number };
  shareImage: string;
  relatedEpisodeSlug: string;
  /** When the article first went live on ideafluence.in. */
  publishedAt: string;
  /** Confirmed personal author; null shows "Published by Ideafluence" instead. */
  author: string | null;
  introduction: string[];
  sections: InsightSection[];
};

export const insights: Insight[] = [
  {
    slug: "harnessing-ai-for-environmental-resilience",
    title: "Harnessing AI for Environmental Resilience",
    deck: "Exploring the intersection of technology and nature with Dr. Surajit Lahiri",
    excerpt:
      "How artificial intelligence can help anticipate environmental risks, support preventative action and strengthen resilience.",
    metaDescription:
      "Explore AI for environmental resilience with Dr. Surajit Lahiri: environmental risk, early warnings, preventative action and the path from reaction to proaction.",
    category: "AI & Intelligence",
    image: {
      url: articleImage.url,
      smallUrl: articleImageSmall.url,
      alt: "Clouds drifting through a forested mountain valley beside a winding river",
      width: 1440,
      height: 960,
    },
    shareImage: shareImage.url,
    relatedEpisodeSlug: "episode-002-ai-for-environmental-resilience",
    publishedAt: "2026-12-23T16:10:04+00:00",
    author: null,
    introduction: [
      "In our latest dialogue, we dive deep into the transformative role of artificial intelligence in environmental protection. With climate change escalating, how can technology not only monitor but also predict and prevent environmental disasters? This conversation with Dr. Surajit Lahiri, a leader in environmental AI, sheds light on innovative solutions amidst growing challenges.",
    ],
    sections: [
      {
        title: "The Role of AI Beyond Business",
        paragraphs: [
          "Sunil Tiwari opens the discussion emphasizing that while AI is often linked to productivity and automation, its application extends far into environmental realms. From mitigating wildfires to preserving biodiversity, AI can leverage vast amounts of environmental data to forecast hazards and drive preventative measures. As Sunil notes, “AI gives us new ways to understand this information, identify risk, and possibly act before serious damages happen.”",
          "This is not just an academic discussion; it’s about real-world implications for agriculture, infrastructure, and public safety.",
        ],
      },
      {
        title: "Dr. Lahiri's Insights on Environmental Challenges",
        paragraphs: [
          "Dr. Surajit Lahiri, with over two decades of experience, underscores the urgency of this dialogue. He shares his personal journey from corporate technology to focusing on environmental AI, driven by his passion for wildlife conservation. “My experience in business gave me a way to investigate whether preventing environmental damage could also make financial sense,” he explains, highlighting the intersection of ecological balance and economic viability.",
        ],
      },
      {
        title: "Bridging Gaps in Environmental Management",
        paragraphs: [
          "A significant portion of their conversation addresses the gaps in current environmental management practices. Dr. Lahiri identifies key issues: missing early signs of risk, lack of clarity in responsibility for action, and delayed funding for preventative measures. He states, “The responsibility of acting is often unclear and funding frequently arrives after damage has occurred.” This disconnect can lead to missed opportunities for intervention, as illustrated by recent flooding incidents.",
        ],
      },
      {
        title: "From Reaction to Proaction",
        paragraphs: [
          "As the discussion progresses, the focus shifts to how AI can foster a proactive approach to environmental management. Dr. Lahiri explains how integrated technologies, such as satellite imagery and connected sensors, can facilitate early alerts. “An early alert can give the responsible team the time to reduce exposure, which is critical,” he notes, providing the example of landslide warning systems in Himachal Pradesh, India, which can offer crucial warnings before disasters occur.",
        ],
      },
      {
        title: "The Path Forward",
        paragraphs: [
          "This conversation serves as a call to action for business leaders, policymakers, and technologists alike. The intersection of AI and environmental stewardship is not merely an opportunity; it’s a necessity for ensuring the resilience of our ecosystems and communities. As Dr. Lahiri aptly summarizes, “We can at least reduce the number of people in its path.”",
          "This dialogue not only emphasizes the importance of technology in addressing environmental issues but also invites us to reflect on our roles in fostering sustainability.",
        ],
      },
    ],
  },
];

const WORDS_PER_MINUTE = 200;

/** Whole minutes to read the article's introduction and sections, never less than one. */
export function readingMinutes(insight: Pick<Insight, "introduction" | "sections">): number {
  const words = [
    ...insight.introduction,
    ...insight.sections.flatMap((section) => [section.title, ...section.paragraphs]),
  ]
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

/** The address of a section inside its article, such as "the-path-forward". */
export function sectionId(title: string): string {
  return title
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function findInsight(slug: string): Insight | null {
  return insights.find((insight) => insight.slug === slug) ?? null;
}
