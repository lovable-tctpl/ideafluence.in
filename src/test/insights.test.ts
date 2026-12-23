import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { findInsight, insights } from "@/lib/insights";
import { routeTree } from "@/routeTree.gen";

const insight = findInsight("harnessing-ai-for-environmental-resilience")!;

describe("Environmental resilience Insight", () => {
  it("publishes the supplied article as the first Insight", () => {
    expect(insights).toHaveLength(1);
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

  it("serves the article at its own Insights address", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(
      router.matchRoutes("/insights/harnessing-ai-for-environmental-resilience").at(-1)?.routeId,
    ).toBe("/insights_/$articleSlug");
  });
});
