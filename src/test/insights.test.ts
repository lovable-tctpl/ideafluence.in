import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { findInsight, insights, readingMinutes, sectionId } from "@/lib/insights";
import { formatDate } from "@/lib/site";
import { routeTree } from "@/routeTree.gen";

const insight = findInsight("harnessing-ai-for-environmental-resilience")!;

describe("Environmental resilience Insight", () => {
  it("publishes the supplied article as the first Insight", () => {
    expect(insights).toHaveLength(2);
    expect(insight.title).toBe("Harnessing AI for Environmental Resilience");
    expect(insight.deck).toContain("Dr. Surajit Lahiri");
    expect(insight.sections.map((section) => section.title)).toEqual([
      "The Role of AI Beyond Business",
      "Dr. Lahiri's Insights on Environmental Challenges",
      "Bridging Gaps in Environmental Management",
      "From Reaction to Proaction",
      "The Path Forward",
    ]);
  });

  it("uses the approved brand name and links to Episode 002", () => {
    const articleText = [
      ...insight.introduction,
      ...insight.sections.flatMap((section) => section.paragraphs),
    ].join(" ");
    expect(articleText).not.toContain("Idea Influence");
    expect(insight.relatedEpisodeSlug).toBe("episode-002-ai-for-environmental-resilience");
  });

  it("uses a responsive editorial image and its 1200 by 630 sharing crop", () => {
    expect(insight.image.url).toMatch(/environmental-resilience\.webp$/);
    expect(insight.image.smallUrl).toMatch(/environmental-resilience-768\.webp$/);
    expect(insight.shareImage).toMatch(/environmental-resilience-share\.jpg$/);
  });

  it("shows the day the article first went live and no unconfirmed author", () => {
    expect(formatDate(insight.publishedAt!)).toBe("23 December 2026");
    expect(insight.author).toBeNull();
  });

  it("estimates reading time at 200 words a minute, rounded up", () => {
    const words = (count: number) => Array(count).fill("word").join(" ");
    expect(readingMinutes({ introduction: [words(200)], sections: [] })).toBe(1);
    expect(readingMinutes({ introduction: [words(201)], sections: [] })).toBe(2);
  });

  it("gives every section its own contents link", () => {
    const ids = insight.sections.map((section) => sectionId(section.title));
    expect(new Set(ids).size).toBe(insight.sections.length);
    expect(ids[1]).toBe("dr-lahiris-insights-on-environmental-challenges");
  });

  it("serves the article at its own Insights address", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(
      router.matchRoutes("/insights/harnessing-ai-for-environmental-resilience").at(-1)?.routeId,
    ).toBe("/insights_/$articleSlug");
  });
});

describe("Banking companion Insight", () => {
  const banking = findInsight("navigating-ai-impact-banking-financial-services")!;

  it("connects the supplied newsletter to Episode 001", async () => {
    const { findEpisode } = await import("@/lib/episodes");
    expect(banking.relatedEpisodeSlug).toBe("episode-001-ai-in-bfsi");
    expect(findEpisode(banking.relatedEpisodeSlug)?.relatedInsightSlug).toBe(banking.slug);
  });

  it("does not claim an unverified first-publication date or personal author", () => {
    expect(banking.publishedAt).toBeNull();
    expect(banking.author).toBeNull();
  });
});
