import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import {
  chapterTime,
  episodes,
  findEpisode,
  latestEpisodes,
  playableVideoId,
  series,
  videoStructuredData,
  youtubeId,
} from "@/lib/episodes";
import { routeTree } from "@/routeTree.gen";

const episode = findEpisode("episode-001-ai-in-bfsi")!;

describe("Episode 001 videos", () => {
  it("embeds teaser 1 with the supplied video ID", () =>
    expect(playableVideoId(episode.teasers[0]!)).toBe("a8ItxtF4mPY"));
  it("embeds teaser 2 with the supplied video ID", () =>
    expect(playableVideoId(episode.teasers[1]!)).toBe("JLsHGzLcLwk"));
  it("embeds teaser 3 with the supplied video ID", () =>
    expect(playableVideoId(episode.teasers[2]!)).toBe("cYtf40tYwOI"));
  it("uses the supplied teaser titles", () =>
    expect(episode.teasers.map((teaser) => teaser.title)).toEqual([
      "Will AI Change the First Rung of a Banking Career?",
      "What Is Agentic AI in Banking?",
      "Can AI Make Banking More Human?",
    ]));
  it("embeds the full episode with the supplied video ID", () =>
    expect(playableVideoId(episode.fullEpisode)).toBe("OK8MLMzL2DM"));
  it("never exposes a video that is not marked public, even with a link", () =>
    expect(
      playableVideoId({ youtubeUrl: "https://youtu.be/a8ItxtF4mPY", status: "pending" }),
    ).toBeNull());
  it("activates a video once it has a link and is marked public", () =>
    expect(
      playableVideoId({
        youtubeUrl: "https://www.youtube.com/watch?v=a8ItxtF4mPY",
        status: "public",
      }),
    ).toBe("a8ItxtF4mPY"));
  it("rejects a video ID containing a space", () =>
    expect(youtubeId("https://youtu.be/JL sHGzLcLwk")).toBeNull());
  it("rejects links that are not YouTube", () =>
    expect(youtubeId("https://example.org/a8ItxtF4mPY")).toBeNull());
});

describe("Episode 002 release state", () => {
  const secondEpisode = findEpisode("episode-002-ai-for-environmental-resilience")!;

  it("introduces the supplied guest with his photograph and no invented biography", () => {
    expect(secondEpisode.number).toBe("002");
    expect(secondEpisode.guest.name).toBe("Dr. Surajit Lahiri");
    expect(secondEpisode.guest.biography).toBeNull();
    expect(secondEpisode.guest.linkedinUrl).toBe(
      "https://www.linkedin.com/in/surajitlahiri-digitalleader/",
    );
    expect(secondEpisode.guest.photo).toMatchObject({
      alt: "Dr. Surajit Lahiri, guest on Ideafluence Dialogues Episode 002",
      width: 1254,
      height: 1254,
    });
  });

  it("offers a smaller copy of the supplied portrait for small displays", () => {
    expect(secondEpisode.guest.photo?.url).toMatch(
      /^\/__l5e\/assets-v1\/.+\/dr-surajit-lahiri-episode-002\.jpg$/,
    );
    expect(secondEpisode.guest.photo?.smallUrl).toMatch(
      /^\/__l5e\/assets-v1\/.+\/dr-surajit-lahiri-episode-002-480\.jpg$/,
    );
  });

  it("releases the full episode using the supplied YouTube link", () => {
    expect(secondEpisode.fullEpisode.youtubeUrl).toBe(
      "https://www.youtube.com/watch?v=ZbWGjyjXPAI",
    );
    expect(secondEpisode.fullEpisode.status).toBe("public");
    expect(playableVideoId(secondEpisode.fullEpisode)).toBe("ZbWGjyjXPAI");
  });

  it("uses the nine supplied Instagram shorts in order instead of YouTube teasers", () => {
    expect(secondEpisode.teasers).toEqual([]);
    expect(secondEpisode.instagramShorts?.map((short) => short.url)).toEqual([
      "https://www.instagram.com/ideafluence2027/reel/DhUby0xqkXe/",
      "https://www.instagram.com/ideafluence2027/reel/DhUboNRKv8P/",
      "https://www.instagram.com/ideafluence2027/reel/DhUbfR9KoOO/",
      "https://www.instagram.com/ideafluence2027/reel/DhUazmnK6Qa/",
      "https://www.instagram.com/ideafluence2027/reel/DhUapbgKN74/",
      "https://www.instagram.com/ideafluence2027/reel/DhUaeXTqNFE/",
      "https://www.instagram.com/ideafluence2027/reel/DhUaKDbqh_S/",
      "https://www.instagram.com/ideafluence2027/reel/DhUZ-z2Kdp1/",
      "https://www.instagram.com/ideafluence2027/reel/DhUWtmcqz2w/",
    ]);
    expect(episode.instagramShorts).toBeUndefined();
  });

  it("connects the episode to its companion Insight", () => {
    expect(secondEpisode.relatedInsightSlug).toBe("harnessing-ai-for-environmental-resilience");
  });
});

describe("Video search details", () => {
  it("uses the official YouTube publication dates for every released video", () => {
    expect([...episode.teasers, episode.fullEpisode].map((video) => video.publishedAt)).toEqual([
      "2026-12-13T09:51:53+00:00",
      "2026-12-14T09:54:55+00:00",
      "2026-12-15T06:36:27+00:00",
      "2026-12-17T09:13:42+00:00",
    ]);
  });
  it("describes a public dated video with its thumbnail and player address", () => {
    expect(videoStructuredData(episode.teasers[0]!)).toMatchObject({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      uploadDate: "2026-12-13T09:51:53+00:00",
      thumbnailUrl: ["https://i.ytimg.com/vi/a8ItxtF4mPY/hqdefault.jpg"],
      embedUrl: "https://www.youtube-nocookie.com/embed/a8ItxtF4mPY",
    });
  });
  it("includes Episode 002 video search details using its official YouTube feed timestamp", () => {
    const secondEpisode = findEpisode("episode-002-ai-for-environmental-resilience")!;
    expect(videoStructuredData(secondEpisode.fullEpisode)).toMatchObject({
      "@type": "VideoObject",
      uploadDate: "2026-12-24T07:24:49+00:00",
      contentUrl: "https://www.youtube.com/watch?v=ZbWGjyjXPAI",
      embedUrl: "https://www.youtube-nocookie.com/embed/ZbWGjyjXPAI",
    });
  });
  it("omits video search details when no authoritative publication date is known", () =>
    expect(
      videoStructuredData({
        title: "Unreleased",
        description: "Not yet published.",
        youtubeUrl: "https://youtu.be/a8ItxtF4mPY",
        status: "public",
        publishedAt: null,
      }),
    ).toBeNull());
});

describe("Episode 001 guest", () => {
  it("offers a smaller copy of the supplied portrait for small displays", () => {
    expect(episode.guest.photo?.smallUrl).toMatch(
      /^\/__l5e\/assets-v1\/.+\/dr-siddhartha-pappala-episode-001-480\.jpg$/,
    );
  });
  it("shows the supplied name and LinkedIn profile without an invented biography", () => {
    expect(episode.guest.name).toBe("Dr. Siddhartha Pappala");
    expect(episode.guest.biography).toBeNull();
    expect(episode.guest.linkedinUrl).toBe("https://www.linkedin.com/in/pappalas/");
  });
});

describe("Dialogues artwork", () => {
  it("keeps the supplied square podcast logo at full size for search engines", () => {
    expect(series.artwork.url).toMatch(/^\/__l5e\/assets-v1\/.+\/dialogues-podcast\.png$/);
    expect(series.artwork.width).toBe(1254);
    expect(series.artwork.height).toBe(1254);
  });
  it("shows a lighter square copy of the same logo on the page", () => {
    expect(series.logo.url).toMatch(/^\/__l5e\/assets-v1\/.+\/dialogues-podcast-512\.webp$/);
    expect(series.logo.width).toBe(series.logo.height);
  });
});

describe("Episode routing", () => {
  it("serves both supplied episodes through the episode route", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const path of [
      "/dialogues/episode-001-ai-in-bfsi",
      "/dialogues/episode-002-ai-for-environmental-resilience",
    ]) {
      expect(router.matchRoutes(path).at(-1)?.routeId).toBe("/dialogues_/$episodeSlug");
    }
  });
});

describe("Latest Dialogues on Home", () => {
  it("shows released episodes newest first", () =>
    expect(latestEpisodes(2).map((item) => item.number)).toEqual(["002", "001"]));
  it("leaves out an episode whose full video is not released", () => {
    const pending = {
      ...episodes[1]!,
      fullEpisode: { ...episodes[1]!.fullEpisode, status: "pending" as const },
    };
    expect(latestEpisodes(2, [episodes[0]!, pending]).map((item) => item.number)).toEqual(["001"]);
  });
});

describe("Episode chapters", () => {
  it("matches the times YouTube shows for Episode 001 and marks them as automatic", () => {
    expect(episode.chapters?.source).toBe("youtube-auto");
    expect(episode.chapters?.items.map((chapter) => chapterTime(chapter.seconds))).toEqual([
      "0:00",
      "2:57",
      "9:03",
      "15:45",
      "24:43",
      "32:55",
      "40:23",
      "49:50",
      "1:00:16",
    ]);
  });
  it("shows no chapters for Episode 002 until verified ones exist", () =>
    expect(findEpisode("episode-002-ai-for-environmental-resilience")!.chapters).toBeUndefined());
});
