import { createFileRoute } from "@tanstack/react-router";
import { Closing, Eyebrow, PageHeading, Principles } from "@/components/site/editorial";
import { pageHead } from "@/lib/site";
import perspective from "@/assets/perspective.webp.asset.json";
import shareImage from "@/assets/ideafluence-share.jpg.asset.json";
export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  component: About,
  head: () =>
    pageHead(
      "About Ideafluence | Ideas. Intelligence. Influence.",
      "Our purpose, mission and independent editorial philosophy: meaningful ideas, real experiences and different perspectives on AI and the world ahead.",
      "/about",
      shareImage.url,
    ),
});
function About() {
  return (
    <>
      <PageHeading
        label="About Ideafluence"
        title="Ideas. Intelligence. Influence."
        description="An independent media and knowledge platform for a world worth understanding."
      />
      <section className="section site-width article-layout">
        <aside>
          <img
            src={perspective.url}
            alt="A human figure exploring a sunlit architectural passage"
            width={1536}
            height={1024}
            fetchPriority="high"
            className="h-auto w-full"
          />
          <p className="mt-4 text-xs text-muted-foreground">
            A different perspective opens new possibilities.
          </p>
        </aside>
        <div>
          <div className="article-section">
            <h2>The world is changing.</h2>
            <div className="prose">
              <p>
                Artificial intelligence, emerging technologies, new ways of working and evolving
                ideas are reshaping how we think, lead, build and live.
              </p>
              <p>
                Understanding these changes requires more than headlines, opinions and predictions.
                It requires thoughtful conversations, different perspectives and a willingness to
                explore questions that matter.
              </p>
              <p>
                Ideafluence is an independent media and knowledge platform built around ideas,
                intelligence and influence. We bring together people, experiences and perspectives
                to explore AI, technology, leadership, business, society and the world ahead.
              </p>
              <p>
                We look beyond the hype to understand what is happening, explore experiences,
                decisions, challenges, lessons and ideas.
              </p>
            </div>
          </div>
          {[
            [
              "Our purpose",
              "To make meaningful ideas, experiences and perspectives accessible, helping people better understand the evolving world of AI and the forces shaping our future.",
            ],
            [
              "Our mission",
              "To bring together people, ideas, perspectives and real-world experiences to explore artificial intelligence, its possibilities, challenges and impact on business, technology and society, and the broader questions shaping our future.",
            ],
            [
              "Our vision",
              "To become a trusted independent media and knowledge platform for ideas, conversations and perspectives that help people understand artificial intelligence and the world it is shaping.",
            ],
          ].map(([title, copy]) => (
            <section className="article-section" key={title}>
              <h2>{title}</h2>
              <p className="prose">{copy}</p>
            </section>
          ))}
          <section className="article-section">
            <h2>Our approach</h2>
            <div className="prose">
              <p>
                We believe meaningful conversations can challenge assumptions, change perspectives
                and open new possibilities.
              </p>
              <p>
                We are curious about ideas. We value experience. We welcome different perspectives.
                We believe complex ideas can be explored without making them inaccessible.
              </p>
              <p>
                We are interested in what is happening, what is changing, what is working, what is
                failing and what we should think about next.
              </p>
            </div>
          </section>
        </div>
      </section>
      <section className="section border-t border-border">
        <div className="site-width story-grid">
          <div>
            <Eyebrow>Our philosophy</Eyebrow>
            <h2 className="section-title">
              Not all the answers.
              <br />
              Better questions.
            </h2>
            <p className="section-intro">
              The most interesting conversations are not about having all the answers. They are
              about discovering better questions.
              <br />
              <br />
              This is Ideafluence.
            </p>
          </div>
          <Principles />
        </div>
      </section>
      <Closing />
    </>
  );
}
