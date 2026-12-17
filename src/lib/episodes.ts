// Single source of truth for Ideafluence Dialogues episodes and their videos.
// To release a video: set its youtubeUrl and change status to "public". Nothing else changes.
// Relative imports only: vite.config.ts reads this file to prerender every episode page.
import shareImage from "../assets/dialogues-share.jpg.asset.json";
import podcastArtwork from "../assets/dialogues-podcast.png.asset.json";
import podcastLogo from "../assets/dialogues-podcast-512.webp.asset.json";
import guestPhoto from "../assets/dr-siddhartha-pappala-episode-001.jpg.asset.json";

export type VideoStatus = "public" | "pending";
export type EpisodeVideo = {
  title: string;
  description: string;
  youtubeUrl: string | null;
  status: VideoStatus;
};
export type EpisodeGuest = {
  name: string;
  photo: { url: string; alt: string; width: number; height: number } | null;
  biography: string[] | null;
  linkedinUrl: string | null;
};
export type Episode = {
  slug: string;
  number: string;
  title: string;
  guest: EpisodeGuest;
  description: string[];
  metaDescription: string;
  shareImage: string;
  teasers: EpisodeVideo[];
  fullEpisode: EpisodeVideo & { summary: string[] | null };
  themes: string[];
};

export const series = {
  name: "Ideafluence Dialogues",
  // Supplied artwork at full size for search engines; the page shows a lighter copy of it.
  artwork: { url: podcastArtwork.url, width: 1254, height: 1254 },
  logo: { url: podcastLogo.url, width: 512, height: 512 },
  about: [
    "Ideafluence Dialogues brings together experienced professionals, business leaders, technologists and innovators to explore ideas shaping industries and the future.",
    "Through meaningful conversations, we aim to make complex developments easier to understand and bring practical perspectives to important business and technology questions.",
  ],
};

export const episodes: Episode[] = [
  {
    slug: "episode-001-ai-in-bfsi",
    number: "001",
    title: "AI in BFSI: From Digital Transformation to Intelligent Banking",
    guest: {
      name: "Dr. Siddhartha Pappala",
      photo: {
        url: guestPhoto.url,
        alt: "Dr. Siddhartha Pappala, guest on Ideafluence Dialogues Episode 001",
        width: 864,
        height: 1091,
      },
      biography: null,
      linkedinUrl: "https://www.linkedin.com/in/pappalas/",
    },
    description: [
      "Banking is entering a new phase of transformation. Artificial Intelligence is changing how financial institutions operate, how employees work and how customers experience banking.",
      "In this conversation, we explore the role of AI in BFSI, the evolution from traditional automation to Agentic AI, the future of banking jobs and the importance of keeping banking human.",
    ],
    metaDescription:
      "Explore how Artificial Intelligence is transforming banking, financial services, customer experience and the future of banking jobs in this conversation with Dr. Siddhartha Pappala.",
    shareImage: shareImage.url,
    teasers: [
      {
        title: "Will AI Change the First Rung of a Banking Career?",
        description:
          "AI agents are taking over routine tasks in banking. What does this mean for entry-level roles, and how should young professionals prepare for the change?",
        youtubeUrl: "https://youtu.be/a8ItxtF4mPY",
        status: "public",
      },
      {
        title: "What Is Agentic AI in Banking?",
        description:
          "What is the difference between Generative AI and Agentic AI? Discover how an AI system can move beyond answering questions to executing multi-step banking workflows.",
        youtubeUrl: "https://youtu.be/JLsHGzLcLwk",
        status: "public",
      },
      {
        title: "Can AI Make Banking More Human?",
        description:
          "If AI takes over routine work, can banking employees spend more time understanding customers and helping them?",
        youtubeUrl: "https://youtu.be/cYtf40tYwOI",
        status: "public",
      },
    ],
    fullEpisode: {
      title: "AI in BFSI: From Digital Transformation to Intelligent Banking",
      description:
        "Watch our complete conversation with Dr. Siddhartha Pappala.",
      youtubeUrl: "https://www.youtube.com/watch?v=OK8MLMzL2DM",
      status: "public",
      summary: null,
    },
    themes: [
      "AI and the transformation of banking.",
      "Generative AI versus Agentic AI.",
      "AI agents and banking operations.",
      "The changing nature of entry-level banking jobs.",
      "The future of banking professionals.",
      "AI, customer experience and human interaction.",
      "Trust and responsible AI adoption in financial services.",
    ],
  },
];

export function findEpisode(slug: string): Episode | null {
  return episodes.find((episode) => episode.slug === slug) ?? null;
}

/** Extracts the 11-character video ID from a YouTube link; null for anything else. */
export function youtubeId(url: string | null): string | null {
  if (!url) return null;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  const host = parsed.hostname.replace(/^(www|m)\./, "");
  let id: string | null = null;
  if (host === "youtu.be") id = parsed.pathname.slice(1);
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    id =
      parsed.pathname === "/watch"
        ? parsed.searchParams.get("v")
        : (parsed.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1] ?? null);
  }
  return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
}

/** A video is shown only when it is marked public and has a valid YouTube link. */
export function playableVideoId(video: Pick<EpisodeVideo, "youtubeUrl" | "status">): string | null {
  return video.status === "public" ? youtubeId(video.youtubeUrl) : null;
}
