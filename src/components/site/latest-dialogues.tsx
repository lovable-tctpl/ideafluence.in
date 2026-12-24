import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow, TextLink } from "@/components/site/editorial";
import type { Episode } from "@/lib/episodes";
import { formatDate } from "@/lib/site";

/** Released episodes on Home; renders nothing until at least one is available. */
export function LatestDialogues({ episodes }: { episodes: Episode[] }) {
  if (episodes.length === 0) return null;
  return (
    <section
      className="border-b border-border py-14 md:py-16"
      aria-labelledby="latest-dialogues-heading"
    >
      <div className="site-width">
        <Eyebrow>Watch now</Eyebrow>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2 id="latest-dialogues-heading" className="section-title">
            Latest Dialogues.
          </h2>
          <TextLink to="/dialogues">See all Dialogues</TextLink>
        </div>
        <ul className="mt-8 grid list-none gap-x-14 p-0 lg:grid-cols-2">
          {episodes.map(({ slug, number, title, guest, fullEpisode }) => (
            <li key={slug} className="border-t border-border">
              <Link
                to="/dialogues/$episodeSlug"
                params={{ episodeSlug: slug }}
                className="group grid grid-cols-[96px_minmax(0,1fr)] items-start gap-5 py-7 sm:grid-cols-[144px_minmax(0,1fr)] sm:gap-7"
              >
                {guest.photo ? (
                  <img
                    src={guest.photo.smallUrl}
                    alt=""
                    width={guest.photo.width}
                    height={guest.photo.height}
                    loading="lazy"
                    className="aspect-square w-full object-cover object-top"
                  />
                ) : (
                  <span className="aspect-square bg-muted" aria-hidden="true" />
                )}
                <span className="min-w-0">
                  <span className="block text-xs text-muted-foreground">
                    Episode {number}
                    {fullEpisode.publishedAt && ` · ${formatDate(fullEpisode.publishedAt)}`}
                  </span>
                  <span className="mt-3 block font-editorial text-[23px] leading-tight group-hover:underline md:text-[27px]">
                    {title}
                  </span>
                  <span className="mt-3 block text-[13px] text-muted-foreground">
                    Featuring {guest.name}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold">
                    Watch the episode <ArrowUpRight className="size-3" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
