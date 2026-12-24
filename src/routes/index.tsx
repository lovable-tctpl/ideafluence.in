import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow, TextLink, Pillars, Principles, Closing } from "@/components/site/editorial";
import { InsightList } from "@/components/site/insight-list";
import { LatestDialogues } from "@/components/site/latest-dialogues";
import { latestEpisodes } from "@/lib/episodes";
import { insights } from "@/lib/insights";
import { pageHead, pageUrl, site } from "@/lib/site";
import perspective from "@/assets/perspective.webp.asset.json";
import conversation from "@/assets/conversation.webp.asset.json";
import shareImage from "@/assets/ideafluence-share.jpg.asset.json";
import lightLogo from "@/assets/logo-light.png.asset.json";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  component: Index,
  head: () => ({
    ...pageHead(
      "Ideafluence | Ideas. Intelligence. Influence.",
      site.description,
      "/",
      shareImage.url,
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: site.name,
          url: pageUrl("/"),
          logo: `${site.url}${lightLogo.url}`,
          description: site.description,
          slogan: site.tagline,
          sameAs: [site.linkedinUrl, site.youtubeUrl, site.instagramUrl],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: pageUrl("/"),
          description: site.description,
        }),
      },
    ],
  }),
});
function Index() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src={perspective.url}
          alt="A person walking toward sunlight through a monumental architectural doorway"
          width={1536}
          height={1024}
          fetchPriority="high"
        />
        <div className="site-width hero-content fade-in">
          <Eyebrow>Independent media. Meaningful perspectives.</Eyebrow>
          <h1>
            Beyond the noise.
            <br />
            Into the <em>ideas.</em>
          </h1>
          <div className="hero-copy">
            <p>Artificial intelligence is changing how we think, work, lead and live.</p>
            <p className="mt-3">
              Beyond headlines and hype, there are ideas, experiences and questions worth exploring.
            </p>
            <p className="mt-3">
              We bring together people and perspectives to understand what is changing, why it
              matters and what comes next.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button asChild className="editorial-button button-hero">
              <Link to="/dialogues">
                Explore Dialogues <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="ghost" className="editorial-button button-hero-link">
              <Link to="/about">
                About Ideafluence <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="hero-bottom">
          <div className="site-width hero-bottom-inner">
            <span>Ideas. Intelligence. Influence.</span>
            <span>A wider lens on the world ahead</span>
          </div>
        </div>
      </section>
      <LatestDialogues episodes={latestEpisodes(2)} />
      <section className="section site-width">
        <div className="story-grid">
          <div>
            <Eyebrow>What is Ideafluence?</Eyebrow>
            <h2 className="section-title">
              Ideas that deserve
              <br />
              more than a headline.
            </h2>
          </div>
          <div className="prose">
            <p>
              We live in a time of rapid change. Artificial intelligence, emerging technologies, new
              ways of working and evolving ideas are reshaping businesses, industries, leadership
              and society.
            </p>
            <p>
              Understanding these changes requires more than headlines, opinions and predictions. It
              requires thoughtful conversations, different perspectives and a willingness to explore
              questions that matter.
            </p>
            <p>
              Ideafluence is an independent media and knowledge platform built around ideas,
              intelligence and influence. We explore what is happening, why it matters and what we
              should think about next.
            </p>
            <div className="mt-4">
              <TextLink to="/about">Discover our perspective</TextLink>
            </div>
          </div>
        </div>
        <div className="brand-words mt-14">
          {[
            [
              "Ideas.",
              "Ideas challenge assumptions, open possibilities and help us see the world differently.",
            ],
            [
              "Intelligence.",
              "Intelligence helps us make sense of complexity. From human reasoning and experience to artificial intelligence and emerging technologies.",
            ],
            [
              "Influence.",
              "Ideas, when explored, shared and acted upon, can shape how we think, lead, build and live.",
            ],
          ].map(([title, copy]) => (
            <div key={title}>
              <h3 className="brand-word">{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
        <p className="mt-9 text-center text-xs text-muted-foreground">
          Ideas spark thought. Intelligence deepens understanding. Influence shapes what comes next.
        </p>
      </section>
      <section className="band section">
        <div className="site-width feature-grid">
          <div>
            <Eyebrow>The flagship series</Eyebrow>
            <h2 className="section-title mt-6">
              Ideafluence
              <br />
              <em>Dialogues.</em>
            </h2>
            <p className="section-intro">
              Conversations that explore ideas, intelligence, leadership, technology and the world
              ahead.
            </p>
            <div className="prose mt-5">
              <p>
                Through conversations with people building, applying, leading, researching and
                challenging AI, we explore real-world experiences, business transformation, emerging
                technologies, leadership decisions, human intelligence and the questions shaping our
                future.
              </p>
              <p>What is working. What is failing. What we are learning. And what comes next.</p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Button asChild className="editorial-button button-hero">
                <Link to="/dialogues">
                  Explore Dialogues <ArrowUpRight />
                </Link>
              </Button>
              <span className="status">Episodes available now</span>
            </div>
          </div>
          <div className="feature-image">
            <img
              src={conversation.url}
              alt="Two chairs and microphones ready for a thoughtful conversation"
              width={1448}
              height={1086}
              loading="lazy"
            />
            <div className="feature-caption">
              <span className="eyebrow mb-3">A space for better questions</span>
              <strong>Beyond headlines. Beyond hype.</strong>
            </div>
          </div>
        </div>
      </section>
      <section className="section site-width">
        <Eyebrow>Our editorial lens</Eyebrow>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-5">
          <h2 className="section-title">What we explore.</h2>
          <p className="text-xs text-muted-foreground">Six areas. Countless possibilities.</p>
        </div>
        <Pillars />
      </section>
      <section className="section border-y border-border">
        <div className="site-width story-grid">
          <div>
            <Eyebrow>Our approach</Eyebrow>
            <h2 className="section-title">
              We believe in
              <br />
              better conversations.
            </h2>
            <p className="section-intro">
              We are not here to add to the noise. We want to explore meaningful ideas, question
              assumptions, listen to different perspectives and understand the experiences shaping
              our world.
            </p>
          </div>
          <div>
            <Principles />
            <p className="section-intro">
              The most interesting conversations are not always about finding answers. Sometimes,
              they begin by discovering better questions.
            </p>
          </div>
        </div>
      </section>
      <section className="section site-width">
        <Eyebrow>Insights & perspectives</Eyebrow>
        <h2 className="section-title mt-6">Ideas worth exploring.</h2>
        <p className="section-intro">
          Perspectives, reflections and ideas across AI, technology, leadership, business and
          society.
        </p>
        <InsightList insights={insights} />
        <div className="mt-5">
          <TextLink to="/insights">Explore Ideafluence Insights</TextLink>
        </div>
      </section>
      <Closing />
    </>
  );
}
