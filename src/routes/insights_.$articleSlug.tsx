import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/site/editorial";
import { ShareControls } from "@/components/site/share-controls";
import { Button } from "@/components/ui/button";
import { findEpisode, playableVideoId } from "@/lib/episodes";
import { findInsight, readingMinutes, sectionId, type Insight } from "@/lib/insights";
import { formatDate, pageHead, pageUrl, site } from "@/lib/site";

function insightHead(insight: Insight) {
  const path = `/insights/${insight.slug}`;
  const url = pageUrl(path);
  const image = `${site.url}${insight.shareImage}`;
  const head = pageHead(
    `${insight.title} | Ideafluence Insights`,
    insight.metaDescription,
    path,
    insight.shareImage,
    "article",
  );
  return {
    ...head,
    meta: [
      ...head.meta,
      ...(insight.publishedAt
        ? [{ property: "article:published_time", content: insight.publishedAt }]
        : []),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: insight.title,
          description: insight.metaDescription,
          articleSection: insight.category,
          url,
          image,
          ...(insight.publishedAt ? { datePublished: insight.publishedAt } : {}),
          ...(insight.author ? { author: { "@type": "Person", name: insight.author } } : {}),
          publisher: { "@type": "Organization", name: site.name, url: pageUrl("/") },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: site.name, item: pageUrl("/") },
            { "@type": "ListItem", position: 2, name: "Insights", item: pageUrl("/insights") },
            { "@type": "ListItem", position: 3, name: insight.title, item: url },
          ],
        }),
      },
    ],
  };
}

export const Route = createFileRoute("/insights_/$articleSlug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const insight = findInsight(params.articleSlug);
    if (!insight) throw notFound();
    return { insight };
  },
  head: ({ loaderData }) =>
    loaderData
      ? insightHead(loaderData.insight)
      : {
          meta: [
            { title: "Insight not found | Ideafluence" },
            { name: "robots", content: "noindex" },
          ],
        },
  component: InsightPage,
  notFoundComponent: () => (
    <Missing
      title="This insight isn't here."
      text="It may have moved, or it hasn't been published."
    />
  ),
  errorComponent: ({ error }: ErrorComponentProps) => {
    console.error(error);
    return <Missing title="This insight didn't load." text="Please try again in a moment." />;
  },
});

function Missing({ title, text }: { title: string; text: string }) {
  return (
    <section className="section site-width">
      <h1 className="section-title">{title}</h1>
      <p className="section-intro">{text}</p>
      <Button asChild className="editorial-button mt-8">
        <Link to="/insights">Back to Insights</Link>
      </Button>
    </section>
  );
}

function InsightPage() {
  const { insight } = Route.useLoaderData();
  const episode = findEpisode(insight.relatedEpisodeSlug);
  const minutes = readingMinutes(insight);
  const episodeLive = episode ? playableVideoId(episode.fullEpisode) !== null : false;

  return (
    <article>
      <header className="band">
        <div className="site-width py-14 md:py-20">
          <div className="fade-in max-w-4xl">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-[11px] font-semibold text-paper/70 hover:text-paper"
            >
              <ArrowLeft className="size-3" aria-hidden="true" /> All Insights
            </Link>
            <p className="eyebrow mt-9 text-gold">{insight.category}</p>
            <h1 className="mt-6 font-editorial text-[38px] font-normal leading-[1.12] md:text-[58px]">
              {insight.title}
            </h1>
            <p className="mt-6 max-w-3xl font-editorial text-xl text-gold md:text-2xl">
              {insight.deck}
            </p>
            <p className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-xs text-paper/80">
              <span>{insight.author ? `By ${insight.author}` : `Published by ${site.name}`}</span>
              {insight.publishedAt && (
                <>
                  <span aria-hidden="true">·</span>
                  <time dateTime={insight.publishedAt}>{formatDate(insight.publishedAt)}</time>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{minutes} min read</span>
            </p>
            <div className="prose mt-8 max-w-2xl">
              {insight.introduction.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="section site-width" aria-label="Article introduction image">
        <img
          src={insight.image.url}
          srcSet={
            insight.image.smallUrl !== insight.image.url
              ? `${insight.image.smallUrl} 768w, ${insight.image.url} ${insight.image.width}w`
              : undefined
          }
          sizes="(min-width: 1280px) 1216px, (min-width: 1024px) calc(100vw - 112px), (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
          alt={insight.image.alt}
          width={insight.image.width}
          height={insight.image.height}
          fetchPriority="high"
          className="h-auto w-full"
        />
      </section>

      <section className="site-width pb-20" aria-label="Article text">
        <nav
          aria-labelledby="article-contents-heading"
          className="article-layout border-t border-border py-10"
        >
          <h2 id="article-contents-heading" className="eyebrow self-start">
            In this article
          </h2>
          <ol className="list-none p-0">
            {insight.sections.map((section, index) => (
              <li key={section.title} className="border-b border-border first:border-t">
                <a
                  href={`#${sectionId(section.title)}`}
                  className="grid min-h-12 grid-cols-[32px_minmax(0,1fr)] items-baseline py-3 text-sm hover:underline hover:underline-offset-4"
                >
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{section.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        {insight.sections.map((section) => (
          <section
            key={section.title}
            id={sectionId(section.title)}
            className="article-layout border-t border-border py-10"
          >
            <h2 className="font-editorial text-[30px] font-normal leading-tight">
              {section.title}
            </h2>
            <div className="prose text-[15px]">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
        <ShareControls
          label="Share this article"
          title={insight.title}
          url={pageUrl(`/insights/${insight.slug}`)}
        />
      </section>

      {episode && (
        <section className="section band" aria-labelledby="continue-conversation-heading">
          <div className="site-width story-grid items-center">
            <div>
              <Eyebrow>Continue the conversation</Eyebrow>
              <h2 id="continue-conversation-heading" className="section-title">
                Ideafluence Dialogues. Episode {episode.number}.
              </h2>
            </div>
            <div>
              <p className="section-intro !mt-0">
                Explore the conversation with {episode.guest.name} and the ideas behind this
                perspective.
              </p>
              <p className="status mt-6">
                {episodeLive ? "Full episode available" : "Full episode coming soon"}
              </p>
              <Button asChild className="editorial-button button-hero mt-7">
                <Link to="/dialogues/$episodeSlug" params={{ episodeSlug: episode.slug }}>
                  {episodeLive ? "Watch Episode" : "Explore Episode"} {episode.number}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
