// Single source of truth for Ideafluence Dialogues episodes and their videos.
// To release a video: set its youtubeUrl and change status to "public". Nothing else changes.
// Relative imports only: vite.config.ts reads this file to prerender every episode page.
import shareImage from "../assets/dialogues-share.jpg.asset.json";
import podcastArtwork from "../assets/dialogues-podcast.png.asset.json";
import podcastLogo from "../assets/dialogues-podcast-512.webp.asset.json";
import guestPhoto from "../assets/dr-siddhartha-pappala-episode-001.jpg.asset.json";
import guestPhotoSmall from "../assets/dr-siddhartha-pappala-episode-001-480.jpg.asset.json";
import environmentalShareImage from "../assets/environmental-resilience-share.jpg.asset.json";
import surajitPhoto from "../assets/dr-surajit-lahiri-episode-002.jpg.asset.json";
import surajitPhotoSmall from "../assets/dr-surajit-lahiri-episode-002-480.jpg.asset.json";

export type VideoStatus = "public" | "pending";
export type EpisodeVideo = {
  title: string;
  description: string;
  youtubeUrl: string | null;
  status: VideoStatus;
  /** Official publication timestamp from the Ideafluence YouTube feed; null when unavailable. */
  publishedAt: string | null;
};
export type EpisodeGuest = {
  name: string;
  photo: { url: string; smallUrl: string; alt: string; width: number; height: number } | null;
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
  instagramShorts?: { url: string; title: string }[];
  fullEpisode: EpisodeVideo & { summary: string[] | null };
  themes: string[];
  relatedInsightSlug?: string;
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
        smallUrl: guestPhotoSmall.url,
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
      "Explore AI in BFSI and artificial intelligence in banking with Dr. Siddhartha Pappala: Agentic AI, banking jobs, customer experience and keeping banking human.",
    shareImage: shareImage.url,
    teasers: [
      {
        title: "Will AI Change the First Rung of a Banking Career?",
        description:
          "AI agents are taking over routine tasks in banking. What does this mean for entry-level roles, and how should young professionals prepare for the change?",
        youtubeUrl: "https://youtu.be/a8ItxtF4mPY",
        status: "public",
        publishedAt: "2026-12-13T09:51:53+00:00",
      },
      {
        title: "What Is Agentic AI in Banking?",
        description:
          "What is the difference between Generative AI and Agentic AI? Discover how an AI system can move beyond answering questions to executing multi-step banking workflows.",
        youtubeUrl: "https://youtu.be/JLsHGzLcLwk",
        status: "public",
        publishedAt: "2026-12-14T09:54:55+00:00",
      },
      {
        title: "Can AI Make Banking More Human?",
        description:
          "If AI takes over routine work, can banking employees spend more time understanding customers and helping them?",
        youtubeUrl: "https://youtu.be/cYtf40tYwOI",
        status: "public",
        publishedAt: "2026-12-15T06:36:27+00:00",
      },
    ],
    fullEpisode: {
      title: "AI in BFSI: From Digital Transformation to Intelligent Banking",
      description: "Watch our complete conversation with Dr. Siddhartha Pappala.",
      youtubeUrl: "https://www.youtube.com/watch?v=OK8MLMzL2DM",
      status: "public",
      publishedAt: "2026-12-17T09:13:42+00:00",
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
  {
    slug: "episode-002-ai-for-environmental-resilience",
    number: "002",
    title: "Harnessing AI for Environmental Resilience",
    guest: {
      name: "Dr. Surajit Lahiri",
      photo: {
        url: surajitPhoto.url,
        smallUrl: surajitPhotoSmall.url,
        alt: "Dr. Surajit Lahiri, guest on Ideafluence Dialogues Episode 002",
        width: 1254,
        height: 1254,
      },
      biography: null,
      linkedinUrl: "https://www.linkedin.com/in/surajitlahiri-digitalleader/",
    },
    description: [
      "Exploring the intersection of technology and nature with Dr. Surajit Lahiri.",
      "In this conversation, we explore how artificial intelligence can help anticipate environmental risks, support early warnings and move environmental management from reaction to proaction.",
    ],
    metaDescription:
      "Explore AI for environmental resilience with Dr. Surajit Lahiri in Ideafluence Dialogues Episode 002: environmental risk, early warnings and preventative action.",
    shareImage: environmentalShareImage.url,
    teasers: [],
    instagramShorts: [
      {
        url: "https://www.instagram.com/ideafluence2027/reel/DhUby0xqkXe/",
        title: "A 14-minute warning saved 900+ students",
      },
      {
        url: "https://www.instagram.com/ideafluence2027/reel/DhUboNRKv8P/",
        title: "AI flood forecasts still need local expertise",
      },
      {
        url: "https://www.instagram.com/ideafluence2027/reel/DhUbfR9KoOO/",
        title: "Can AI help protect Majuli from erosion ?",
      },
      {
        url: "https://www.instagram.com/ideafluence2027/reel/DhUazmnK6Qa/",
        title: "Can AI protect nature without harming it?",
      },
      {
        url: "https://www.instagram.com/ideafluence2027/reel/DhUapbgKN74/",
        title: "How Sensors could buy time on a landslide-prone road?",
      },
      {
        url: "https://www.instagram.com/ideafluence2027/reel/DhUaeXTqNFE/",
        title: "How to calculate the roi of prevention?",
      },
      {
        url: "https://www.instagram.com/ideafluence2027/reel/DhUaKDbqh_S/",
        title: "Millions got farm advisories - but could they use them?",
      },
      {
        url: "https://www.instagram.com/ideafluence2027/reel/DhUZ-z2Kdp1/",
        title: "What environmental ai actually does?",
      },
      {
        url: "https://www.instagram.com/ideafluence2027/reel/DhUWtmcqz2w/",
        title: "When multiple hazards compete, what should you protect first?",
      },
    ],
    fullEpisode: {
      title: "Harnessing AI for Environmental Resilience",
      description: "Watch our complete conversation with Dr. Surajit Lahiri.",
      youtubeUrl: "https://www.youtube.com/watch?v=ZbWGjyjXPAI",
      status: "public",
      publishedAt: "2026-12-24T07:24:49+00:00",
      summary: null,
    },
    themes: [
      "The role of AI beyond business.",
      "Environmental risk and early warning systems.",
      "Responsibility and funding for preventative action.",
      "Satellite imagery, connected sensors and environmental data.",
      "From reactive response to proactive environmental management.",
      "Ecological balance and economic viability.",
    ],
    relatedInsightSlug: "harnessing-ai-for-environmental-resilience",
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

/** Google video details are emitted only for playable videos with an official publication date. */
export function videoStructuredData(video: EpisodeVideo) {
  const id = playableVideoId(video);
  if (!id || !video.publishedAt) return null;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${id}/hqdefault.jpg`],
    uploadDate: video.publishedAt,
    contentUrl: `https://www.youtube.com/watch?v=${id}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
  };
}
