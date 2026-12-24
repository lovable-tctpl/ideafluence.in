import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Closing, ComingSoon, PageHeading, Eyebrow } from "@/components/site/editorial";
import { InsightList } from "@/components/site/insight-list";
import { insights } from "@/lib/insights";
import { pageHead } from "@/lib/site";
import perspective from "@/assets/perspective.webp.asset.json";
import shareImage from "@/assets/ideafluence-share.jpg.asset.json";
export const Route = createFileRoute("/insights")({
  staticData: { sitemap: true },
  component: Insights,
  head: () =>
    pageHead(
      "AI, Leadership & Technology Insights | Ideafluence",
      "Read Ideafluence Insights on AI, leadership, technology, business and society, including how AI can support environmental resilience and early warnings.",
      "/insights",
      shareImage.url,
    ),
});
const categories = [
  "All perspectives",
  "AI & Intelligence",
  "Leadership",
  "Technology",
  "Business",
  "Society",
];
function Insights() {
  const [category, setCategory] = useState("All perspectives");
  const visibleInsights =
    category === "All perspectives"
      ? insights
      : insights.filter((insight) => insight.category === category);
  return (
    <>
      <PageHeading
        label="Ideafluence Insights"
        title="Ideas, perspectives and explorations worth your time."
        description="Perspectives, reflections, explorations and analysis across AI, leadership, technology, business and society."
      />
      <section className="section site-width">
        <div className="feature-grid">
          <img
            src={perspective.url}
            alt="A person walking toward sunlight through a monumental architectural doorway"
            width={1536}
            height={1024}
            fetchPriority="high"
            className="h-auto w-full"
          />
          <div>
            <h2 className="section-title">
              Not more noise.
              <br />
              More understanding.
            </h2>
            <div className="prose mt-6">
              <p>
                From emerging ideas and industry developments to questions that challenge
                conventional thinking, we explore the context, implications and possibilities behind
                what is changing.
              </p>
              <p>Not to add more noise. But to help make sense of it.</p>
            </div>
          </div>
        </div>
        <div className="mt-16">
          <Eyebrow>Ideas worth exploring</Eyebrow>
          <div className="filter-row" aria-label="Insight categories">
            {categories.map((item) => (
              <Button
                key={item}
                variant={category === item ? "default" : "ghost"}
                className="editorial-button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </Button>
            ))}
          </div>
          <div aria-live="polite">
            {visibleInsights.length > 0 ? (
              <InsightList insights={visibleInsights} />
            ) : (
              <ComingSoon
                title={`${category} perspectives are on their way.`}
                description="Articles, opinions, reflections, analysis, interviews, research briefs and perspectives. Coming soon to Ideafluence."
              />
            )}
          </div>
        </div>
      </section>
      <Closing />
    </>
  );
}
