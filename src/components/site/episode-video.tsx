import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { playableVideoId, type EpisodeVideo } from "@/lib/episodes";

/** A chapter the visitor picked. `request` changes on every pick, so the same one can restart. */
export type VideoSeek = { seconds: number; request: number };

/** 16:9 frame: a thumbnail that loads the privacy-enhanced player only when pressed. */
export function VideoFrame({
  video,
  eager = false,
  seek = null,
}: {
  video: EpisodeVideo;
  eager?: boolean;
  seek?: VideoSeek | null;
}) {
  const id = playableVideoId(video);
  const [playing, setPlaying] = useState(false);
  const [sharp, setSharp] = useState(true);
  const image = useRef<HTMLImageElement>(null);
  // YouTube answers a missing large thumbnail with a tiny grey image; fall back to the standard one.
  const checkThumbnail = () => {
    const element = image.current;
    if (element && element.complete && element.naturalWidth <= 120) setSharp(false);
  };
  useEffect(checkThumbnail, []);

  if (!id) {
    return (
      <div className="flex aspect-video items-center justify-center border border-border bg-secondary px-6 text-center">
        <span className="status text-muted-foreground">Video preview coming soon.</span>
      </div>
    );
  }
  if (playing || seek) {
    return (
      <div className="aspect-video bg-ink">
        <iframe
          key={seek?.request ?? 0}
          className="size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${seek ? `&start=${seek.seconds}` : ""}`}
          title={video.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${video.title}`}
      className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-ink"
    >
      <img
        ref={image}
        src={`https://i.ytimg.com/vi/${id}/${sharp ? "maxresdefault" : "hqdefault"}.jpg`}
        alt=""
        width={1280}
        height={720}
        loading={eager ? "eager" : "lazy"}
        onLoad={checkThumbnail}
        onError={() => setSharp(false)}
        className="size-full object-cover transition-opacity duration-200 group-hover:opacity-85"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-paper text-ink transition-colors duration-200 group-hover:bg-gold">
          <Play className="ml-1 size-6" fill="currentColor" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}

export function YouTubeLink({ video }: { video: EpisodeVideo }) {
  const id = playableVideoId(video);
  if (!id) return null;
  return (
    <Button variant="link" asChild className="h-auto px-0 text-xs">
      <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer">
        Watch on YouTube <ArrowUpRight className="ml-1" aria-hidden="true" />
        <span className="sr-only">: {video.title} (opens in a new tab)</span>
      </a>
    </Button>
  );
}

export function TeaserCard({ video, index }: { video: EpisodeVideo; index: number }) {
  return (
    <article className="flex min-w-0 flex-col">
      <VideoFrame video={video} />
      <span className="mt-5 text-[10px] font-semibold uppercase text-accent">
        Teaser 0{index + 1}
      </span>
      <h3 className="mt-3 font-editorial text-2xl leading-snug">{video.title}</h3>
      <p className="mt-3 text-[13px] leading-[1.8] text-muted-foreground">{video.description}</p>
      <div className="mt-4">
        <YouTubeLink video={video} />
      </div>
    </article>
  );
}
