import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Instagram, Linkedin, User } from "lucide-react";
import { ComingSoon, Eyebrow } from "@/components/site/editorial";
import { EpisodeList } from "@/components/site/episode-list";
import {
  TeaserCard,
  VideoFrame,
  YouTubeLink,
  type VideoSeek,
} from "@/components/site/episode-video";
import { ShareControls } from "@/components/site/share-controls";
import { Button } from "@/components/ui/button";
import {
  chapterTime,
  episodes,
  findEpisode,
  playableVideoId,
  series,
  videoStructuredData,
  type Episode,
} from "@/lib/episodes";
import { findInsight } from "@/lib/insights";
import { formatDate, pageUrl, site } from "@/lib/site";

function episodeHead(episode: Episode) {
  const title = `${episode.title} | ${series.name}`;
  const url = pageUrl(`/dialogues/${episode.slug}`);
  const image = `${site.url}${episode.shareImage}`;
  const videoScripts = [...episode.teasers, episode.fullEpisode].flatMap((video) => {
    const data = videoStructuredData(video);
    return data ? [{ type: "application/ld+json", children: JSON.stringify(data) }] : [];
  });
  return {
    meta: [
      { title },
      { name: "description", content: episode.metaDescription },
      { property: "og:title", content: title },
      { property: "og:description", content: episode.metaDescription },
      { property: "og:type", content: "article" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "PodcastEpisode",
          name: episode.title,
          description: episode.metaDescription,
          url,
          image,
          episodeNumber: Number(episode.number),
          ...(playableVideoId(episode.fullEpisode) && episode.fullEpisode.publishedAt
            ? { datePublished: episode.fullEpisode.publishedAt }
            : {}),
          partOfSeries: {
            "@type": "PodcastSeries",
            name: series.name,
            url: pageUrl("/dialogues"),
          },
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
            { "@type": "ListItem", position: 2, name: series.name, item: pageUrl("/dialogues") },
            { "@type": "ListItem", position: 3, name: episode.title, item: url },
          ],
        }),
      },
      ...videoScripts,
    ],
  };
}

export const Route = createFileRoute("/dialogues_/$episodeSlug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const episode = findEpisode(params.episodeSlug);
    if (!episode) throw notFound();
    return { episode };
  },
  head: ({ loaderData }) =>
    loaderData
      ? episodeHead(loaderData.episode)
      : {
          meta: [
            { title: `Episode not found | ${series.name}` },
            { name: "robots", content: "noindex" },
          ],
        },
  component: EpisodePage,
  notFoundComponent: () => (
    <Missing
      title="This episode isn't here."
      text="It may have moved, or it hasn't been released."
    />
  ),
  errorComponent: ({ error }: ErrorComponentProps) => {
    console.error(error);
    return <Missing title="This episode didn't load." text="Please try again in a moment." />;
  },
});

function Missing({ title, text }: { title: string; text: string }) {
  return (
    <section className="section site-width">
      <h1 className="section-title">{title}</h1>
      <p className="section-intro">{text}</p>
      <Button asChild className="editorial-button mt-8">
        <Link to="/dialogues">Back to Dialogues</Link>
      </Button>
    </section>
  );
}

function EpisodePage() {
  const { episode } = Route.useLoaderData();
  const { guest, fullEpisode } = episode;
  const fullEpisodeLive = playableVideoId(fullEpisode) !== null;
  const instagramShorts = episode.instagramShorts ?? [];
  const otherEpisodes = episodes.filter((other) => other.slug !== episode.slug);
  return (
    <article>
      <header className="band">
        <div
          className={`site-width grid items-center gap-12 py-14 md:py-20 ${guest.photo ? "lg:grid-cols-[minmax(0,1fr)_320px]" : ""}`}
        >
          <div className="fade-in min-w-0">
            <Link
              to="/dialogues"
              className="inline-flex items-center gap-2 text-[11px] font-semibold text-paper/70 hover:text-paper"
            >
              <ArrowLeft className="size-3" aria-hidden="true" /> All Dialogues
            </Link>
            <p className="eyebrow mt-9 text-gold">{series.name}</p>
            <p className="mt-4 text-[11px] font-semibold uppercase text-paper/70">
              Episode {episode.number}
            </p>
            <h1 className="mt-6 max-w-4xl font-editorial text-[36px] font-normal leading-[1.12] md:text-[54px]">
              {episode.title}
            </h1>
            <p className="mt-6 font-editorial text-xl text-gold md:text-2xl">
              Featuring {guest.name}
            </p>
            <div className="prose mt-8 max-w-2xl">
              {episode.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="status mt-9 border border-paper/25 px-4 py-3 !text-[11px]">
              {fullEpisodeLive ? "Full Episode. Available Now" : "Full Episode. Coming Soon"}
            </p>
          </div>
          {guest.photo && (
            <figure className="w-full max-w-[240px] justify-self-center md:max-w-[280px] lg:max-w-[320px]">
              <img
                src={guest.photo.url}
                srcSet={`${guest.photo.smallUrl} 480w, ${guest.photo.url} ${guest.photo.width}w`}
                sizes="(min-width: 1024px) 320px, (min-width: 768px) 280px, 240px"
                alt={guest.photo.alt}
                width={guest.photo.width}
                height={guest.photo.height}
                fetchPriority="high"
                className="aspect-square w-full object-cover object-top"
              />
              <figcaption className="mt-4 text-center text-[11px] font-semibold tracking-wide text-paper/70">
                Our Guest | Episode {episode.number}
              </figcaption>
              {guest.linkedinUrl && (
                <div className="mt-2 text-center">
                  <a
                    href={guest.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-paper/80 underline decoration-paper/30 underline-offset-4 hover:text-gold"
                  >
                    <Linkedin className="size-4 shrink-0" aria-hidden="true" />
                    Connect on LinkedIn
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              )}
            </figure>
          )}
        </div>
      </header>

      {fullEpisodeLive && <FullEpisode episode={episode} />}

      {episode.relatedInsightSlug && <RelatedInsight slug={episode.relatedInsightSlug} />}

      <section className="section site-width" aria-labelledby="teasers-heading">
        <Eyebrow>A preview of the conversation</Eyebrow>
        <h2 id="teasers-heading" className="section-title mt-6">
          {instagramShorts.length > 0 ? "Episode Shorts" : "Episode Teasers"}
        </h2>
        <p className="section-intro max-w-xl">
          Explore some of the key questions and ideas from our conversation with {guest.name}.
        </p>
        {instagramShorts.length > 0 ? (
          <>
            <p className="mt-4 text-xs text-muted-foreground">
              Watch these short clips on Instagram. Each link opens in a new tab.
            </p>
            <ol className="mt-11 grid list-none gap-x-9 gap-y-6 p-0 md:grid-cols-2 lg:grid-cols-3">
              {instagramShorts.map((short, index) => (
                <li key={short.url} className="min-w-0 border-t border-border">
                  <a
                    href={short.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-28 items-center justify-between gap-4 py-6 text-foreground hover:text-accent"
                  >
                    <span className="min-w-0">
                      <span className="flex items-center gap-2 text-[10px] font-semibold uppercase text-accent">
                        <Instagram className="size-4 shrink-0" aria-hidden="true" /> Instagram · Short {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-3 block font-editorial text-2xl">
                        {short.title}
                      </span>
                      <span className="mt-3 block text-xs underline underline-offset-4">
                        Watch on Instagram
                      </span>
                    </span>
                    <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ol>
          </>
        ) : episode.teasers.length > 0 ? (
          <div className="mt-11 grid gap-x-9 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {episode.teasers.map((teaser, index) => (
              <TeaserCard key={teaser.title} video={teaser} index={index} />
            ))}
          </div>
        ) : (
          <ComingSoon
            title="Episode teasers are on their way."
            description={`Teasers from our conversation with ${guest.name} will appear here after release.`}
          />
        )}
      </section>

      {!fullEpisodeLive && <FullEpisode episode={episode} />}

      <section className="section site-width" aria-labelledby="guest-heading">
        <div className="story-grid">
          <div>
            <Eyebrow>About the guest</Eyebrow>
            <h2 id="guest-heading" className="section-title">
              Meet Our Guest
            </h2>
          </div>
          <div className="min-w-0">
            {guest.photo ? (
              <img
                src={guest.photo.url}
                srcSet={`${guest.photo.smallUrl} 480w, ${guest.photo.url} ${guest.photo.width}w`}
                sizes="160px"
                alt={guest.photo.alt}
                width={guest.photo.width}
                height={guest.photo.height}
                loading="lazy"
                className="mb-8 aspect-square h-40 w-40 object-cover object-top"
              />
            ) : (
              <div
                data-testid="guest-photo-placeholder"
                aria-hidden="true"
                className="mb-8 flex aspect-square w-40 items-center justify-center border border-border bg-muted text-muted-foreground"
              >
                <User className="size-14" strokeWidth={1} />
              </div>
            )}
            <h3 className="border-t border-border pt-7 font-editorial text-4xl font-normal">
              {guest.name}
            </h3>
            {guest.biography && (
              <div className="prose mt-6">
                {guest.biography.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section border-t border-border" aria-labelledby="themes-heading">
        <div className="site-width">
          <Eyebrow>What we discuss</Eyebrow>
          <h2 id="themes-heading" className="section-title mt-6">
            Key Themes from This Conversation
          </h2>
          <ol className="pillar-grid list-none p-0">
            {episode.themes.map((theme, index) => (
              <li key={theme} className="pillar">
                <span className="pillar-number">0{index + 1}</span>
                <span className="font-editorial text-[22px] leading-snug">{theme}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section band" aria-labelledby="series-heading">
        <div className="site-width story-grid">
          <div>
            <Eyebrow>About {series.name}</Eyebrow>
            <h2 id="series-heading" className="section-title">
              {site.tagline}
            </h2>
          </div>
          <div className="min-w-0">
            <img
              src={series.logo.url}
              alt="Ideafluence Podcast"
              width={series.logo.width}
              height={series.logo.height}
              loading="lazy"
              className="mb-9 w-40 md:w-48"
            />
            <div className="prose">
              {series.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-xs font-semibold">
              {[
                { label: "YouTube", url: site.youtubeUrl },
                { label: "LinkedIn", url: site.linkedinUrl },
              ].map((channel) => (
                <a
                  key={channel.label}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-b border-gold pb-1 hover:text-gold"
                >
                  {channel.label} <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              ))}
              <Link
                to="/"
                className="inline-flex items-center gap-2 border-b border-gold pb-1 hover:text-gold"
              >
                Website <ArrowUpRight className="size-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section site-width" aria-labelledby="more-heading">
        <Eyebrow>Explore more</Eyebrow>
        <h2 id="more-heading" className="section-title mt-6">
          More Conversations. More Perspectives.
        </h2>
        <EpisodeList episodes={otherEpisodes} />
      </section>
    </article>
  );
}

function RelatedInsight({ slug }: { slug: string }) {
  const insight = findInsight(slug);
  if (!insight) return null;
  return (
    <section className="section border-b border-border" aria-labelledby="related-insight-heading">
      <div className="site-width story-grid items-center">
        <div>
          <Eyebrow>Companion Insight</Eyebrow>
          <h2 id="related-insight-heading" className="section-title">
            {insight.title}
          </h2>
        </div>
        <div>
          <p className="section-intro !mt-0">{insight.excerpt}</p>
          <Button asChild className="editorial-button mt-7">
            <Link to="/insights/$articleSlug" params={{ articleSlug: insight.slug }}>
              Read the full article <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function FullEpisode({ episode }: { episode: Episode }) {
  const { fullEpisode, guest, chapters } = episode;
  const live = playableVideoId(fullEpisode) !== null;
  const player = useRef<HTMLDivElement>(null);
  const [seek, setSeek] = useState<VideoSeek | null>(null);
  const playFrom = (seconds: number) => {
    setSeek((previous) => ({ seconds, request: (previous?.request ?? 0) + 1 }));
    player.current?.scrollIntoView({ block: "center" });
  };
  return (
    <section className="section bg-secondary" aria-labelledby="full-episode-heading">
      <div className="site-width">
        <Eyebrow>Full episode</Eyebrow>
        <h2 id="full-episode-heading" className="section-title mt-6">
          Watch the Full Episode
        </h2>
        {live ? (
          <div className="mt-10 max-w-5xl">
            <div ref={player}>
              <VideoFrame video={fullEpisode} eager seek={seek} />
            </div>
            <h3 className="mt-7 font-editorial text-3xl font-normal">{episode.title}</h3>
            <p className="mt-3 text-[13px] text-muted-foreground">
              Featuring {guest.name}
              {fullEpisode.publishedAt && (
                <>
                  {" · Published "}
                  <time dateTime={fullEpisode.publishedAt}>
                    {formatDate(fullEpisode.publishedAt)}
                  </time>
                </>
              )}
            </p>
            {fullEpisode.summary && (
              <div className="prose mt-6 max-w-3xl">
                {fullEpisode.summary.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            )}
            <div className="mt-5">
              <YouTubeLink video={fullEpisode} />
            </div>
            {chapters && (
              <div className="mt-10 border-t border-border pt-8">
                <h3 className="font-editorial text-2xl font-normal">Chapters</h3>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Select a chapter to play from that point.
                  {chapters.source === "youtube-auto" &&
                    " Chapter titles and times are generated automatically by YouTube."}
                </p>
                <ol className="mt-5 grid list-none gap-x-12 p-0 md:grid-cols-2">
                  {chapters.items.map((chapter) => (
                    <li key={chapter.seconds} className="border-b border-border">
                      <button
                        type="button"
                        onClick={() => playFrom(chapter.seconds)}
                        className="grid min-h-12 w-full cursor-pointer grid-cols-[56px_minmax(0,1fr)] items-baseline gap-3 py-3 text-left text-[13px] hover:underline hover:underline-offset-4"
                      >
                        <span className="font-semibold tabular-nums">
                          {chapterTime(chapter.seconds)}
                        </span>
                        <span>{chapter.title}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            <ShareControls
              className="mt-10"
              label="Share this episode"
              title={`${episode.title} | ${series.name}`}
              url={pageUrl(`/dialogues/${episode.slug}`)}
            />
          </div>
        ) : (
          <div className="coming-soon">
            <div>
              <h3>Coming Soon</h3>
              <p>{fullEpisode.description}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
