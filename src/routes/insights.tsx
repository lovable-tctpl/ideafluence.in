import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Closing, ComingSoon, PageHeading, Eyebrow } from "@/components/site/editorial";
import { pageHead } from "@/lib/site";
export const Route = createFileRoute("/insights")({
  staticData: { sitemap: true },
  component: Insights,
  head: () =>
    pageHead(
      "Ideafluence Insights | Ideas worth exploring",
      "Perspectives, reflections, explorations and analysis across AI, leadership, technology, business and society. Independent insights, coming soon.",
      "/insights",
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
  return (
    <>
      <PageHeading
        label="Ideafluence Insights"
        title="Ideas, perspectives and explorations worth your time."
        description="Perspectives, reflections, explorations and analysis across AI, leadership, technology, business and society."
      />
      <section className="section site-width">
        <div className="story-grid">
          <h2 className="section-title">
            Not more noise.
            <br />
            More understanding.
          </h2>
          <div className="prose">
            <p>
              From emerging ideas and industry developments to questions that challenge conventional
              thinking, we explore the context, implications and possibilities behind what is
              changing.
            </p>
            <p>Not to add more noise. But to help make sense of it.</p>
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
            <ComingSoon
              title={
                category === "All perspectives"
                  ? "Thoughtful perspectives are on their way."
                  : `${category} perspectives are on their way.`
              }
              description="Articles, opinions, reflections, analysis, interviews, research briefs and perspectives. Coming soon to Ideafluence."
            />
          </div>
        </div>
      </section>
      <Closing />
    </>
  );
}
