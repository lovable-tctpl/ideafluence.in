import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { playableVideoId, type Episode } from "@/lib/episodes";

/** Lists real episodes only; an empty list shows an honest coming-soon line. */
export function EpisodeList({
  episodes,
  emptyText = "More conversations coming soon.",
}: {
  episodes: Episode[];
  emptyText?: string;
}) {
  if (episodes.length === 0) {
    return (
      <div className="coming-soon">
        <p className="!mt-0">{emptyText}</p>
        <span className="status">Coming soon</span>
      </div>
    );
  }
  return (
    <ul className="mt-9 list-none border-t border-border p-0">
      {episodes.map((episode) => (
        <li key={episode.slug} className="border-b border-border">
          <Link
            to="/dialogues/$episodeSlug"
            params={{ episodeSlug: episode.slug }}
            className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 py-9"
          >
            <span className="min-w-0">
              <span className="text-[10px] font-semibold uppercase text-accent">
                Episode {episode.number}
              </span>
              <span className="mt-3 block font-editorial text-[26px] leading-tight group-hover:underline md:text-3xl">
                {episode.title}
              </span>
              <span className="mt-3 block text-[13px] text-muted-foreground">
                Featuring {episode.guest.name}
              </span>
              <span className="status mt-5">
                {playableVideoId(episode.fullEpisode)
                  ? "Full episode available"
                  : episode.teasers.some((teaser) => playableVideoId(teaser))
                    ? "Teasers available. Full episode coming soon"
                    : "Episode coming soon"}
              </span>
            </span>
            <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
