import { createFileRoute } from "@tanstack/react-router";
import { Mic, Headphones, ArrowUpRight } from "lucide-react";
import { Eyebrow, PageHeading, TextLink, Pillars } from "@/components/site/editorial";
import { EpisodeList } from "@/components/site/episode-list";
import { episodes, series } from "@/lib/episodes";
import { pageHead, pageUrl, site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import conversation from "@/assets/conversation.webp.asset.json";
import shareImage from "@/assets/conversation-share.jpg.asset.json";

const dialoguesDescription =
  "Long-form conversations on AI, leadership, technology, business transformation and the human choices shaping industries. Watch Ideafluence Dialogues on YouTube.";
export const Route = createFileRoute("/dialogues")({
  staticData: { sitemap: true },
  component: Dialogues,
  head: () => ({
    ...pageHead(
      "Ideafluence Dialogues | AI, leadership and technology",
      dialoguesDescription,
      "/dialogues",
      shareImage.url,
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "PodcastSeries",
          name: series.name,
          description: dialoguesDescription,
          url: pageUrl("/dialogues"),
          image: `${site.url}${series.artwork.url}`,
          publisher: { "@type": "Organization", name: site.name, url: pageUrl("/") },
        }),
      },
    ],
  }),
});
function Dialogues() {
  return (
    <>
      <PageHeading
        label="The flagship series"
        title="Ideafluence Dialogues"
        description="Conversations that explore ideas, intelligence, leadership, technology and the world ahead."
      />
      <section className="section site-width feature-grid">
        <div className="feature-image">
          <img
            src={conversation.url}
            alt="Two chairs and microphones prepared for a thoughtful long-form conversation"
            width={1448}
            height={1086}
            fetchPriority="high"
          />
          <div className="feature-caption">
            <span className="status">Episodes available now</span>
          </div>
        </div>
        <div>
          <Eyebrow>A space for meaningful conversations</Eyebrow>
          <h2 className="section-title mt-6">
            Real experiences.
            <br />
            Different perspectives.
          </h2>
          <div className="prose mt-6">
            <p>
              Ideafluence Dialogues brings together people with experiences, ideas and perspectives
              worth exploring.
            </p>
            <p>
              Through conversations with people building, applying, leading, researching and
              challenging AI, we explore real-world experiences, business transformation, emerging
              technologies, leadership decisions, human intelligence and questions shaping the
              future.
            </p>
            <p>
              Not just headlines. Not just hype.
              <br />
              Real experiences, ideas, challenges, decisions, lessons and perspectives.
            </p>
          </div>
          <div className="mt-5">
            <TextLink to="/contact">Have a perspective worth sharing?</TextLink>
          </div>
        </div>
      </section>
      <section className="section band">
        <div className="site-width story-grid">
          <div>
            <Eyebrow>The format</Eyebrow>
            <h2 className="section-title">Room to go deeper.</h2>
          </div>
          <div>
            {[
              "Long-form conversations.",
              "Thoughtful questions.",
              "Real-world experiences.",
              "Different perspectives.",
              "Ideas worth exploring.",
            ].map((text, index) => (
              <div key={text} className="flex items-center gap-5 border-b border-paper/20 py-5">
                <span className="text-xs text-gold">0{index + 1}</span>
                <span className="font-editorial text-2xl">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section site-width">
        <Eyebrow>Watch & listen</Eyebrow>
        <h2 className="section-title mt-6">The conversation starts here.</h2>
        <EpisodeList episodes={episodes} emptyText="Our first dialogues are on their way." />
        <div className="mt-6 flex flex-wrap gap-8 text-xs text-muted-foreground">
          <Button asChild variant="link" className="h-auto p-0 text-xs">
            <a href={site.youtubeUrl} target="_blank" rel="noopener noreferrer">
              <Mic className="size-4" /> YouTube{" "}
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          </Button>
          <span className="flex items-center gap-2">
            <Headphones className="size-4" /> Spotify{" "}
            <span className="text-[9px]">Coming soon</span>
          </span>
        </div>
      </section>
      <section className="section border-t border-border">
        <div className="site-width">
          <Eyebrow>Across our editorial lens</Eyebrow>
          <h2 className="section-title mt-6">Questions without boundaries.</h2>
          <Pillars />
          <TextLink to="/about">
            The thinking behind Ideafluence <ArrowUpRight />
          </TextLink>
        </div>
      </section>
    </>
  );
}
