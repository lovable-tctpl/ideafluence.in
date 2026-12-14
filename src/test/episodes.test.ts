import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { findEpisode, playableVideoId, series, youtubeId } from "@/lib/episodes";
import { routeTree } from "@/routeTree.gen";

const episode = findEpisode("episode-001-ai-in-bfsi")!;

describe("Episode 001 videos", () => {
  it("embeds teaser 1 with the supplied video ID", () =>
    expect(playableVideoId(episode.teasers[0]!)).toBe("a8ItxtF4mPY"));
  it("embeds teaser 2 with the supplied video ID", () =>
    expect(playableVideoId(episode.teasers[1]!)).toBe("JLsHGzLcLwk"));
  it("shows teaser 3 as a placeholder until its link is supplied", () =>
    expect(playableVideoId(episode.teasers[2]!)).toBeNull());
  it("keeps the full episode unpublished", () =>
    expect(playableVideoId(episode.fullEpisode)).toBeNull());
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

describe("Episode 001 guest", () => {
  it("shows only the supplied name, with no invented biography or profile", () => {
    expect(episode.guest.name).toBe("Dr. Siddhartha Pappala");
    expect(episode.guest.biography).toBeNull();
    expect(episode.guest.linkedinUrl).toBeNull();
  });
});

describe("Dialogues artwork", () => {
  it("uses the supplied square podcast logo", () => {
    expect(series.logo.url).toMatch(/^\/__l5e\/assets-v1\/.+\/dialogues-podcast\.png$/);
    expect(series.logo.width).toBe(1254);
    expect(series.logo.height).toBe(1254);
  });
});

describe("Episode routing", () => {
  it("serves the episode at /dialogues/episode-001-ai-in-bfsi", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/dialogues/episode-001-ai-in-bfsi").at(-1)?.routeId).toBe(
      "/dialogues_/$episodeSlug",
    );
  });
});
