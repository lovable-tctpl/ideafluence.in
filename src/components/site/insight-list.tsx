import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { readingMinutes, type Insight } from "@/lib/insights";
import { formatDate } from "@/lib/site";

export function InsightList({ insights }: { insights: Insight[] }) {
  return (
    <ul className="mt-9 list-none border-t border-border p-0">
      {insights.map((insight) => (
        <li key={insight.slug} className="border-b border-border">
          <Link
            to="/insights/$articleSlug"
            params={{ articleSlug: insight.slug }}
            className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 py-9"
          >
            <span className="min-w-0">
              <span className="text-[10px] font-semibold uppercase text-accent">
                {insight.category}
              </span>
              <span className="mt-3 block max-w-3xl font-editorial text-[26px] leading-tight group-hover:underline md:text-3xl">
                {insight.title}
              </span>
              <span className="mt-4 block max-w-2xl text-[13px] leading-7 text-muted-foreground">
                {insight.excerpt}
              </span>
              <span className="mt-4 block text-xs text-muted-foreground">
                {insight.publishedAt ? `${formatDate(insight.publishedAt)} · ` : ""}
                {readingMinutes(insight)} min read
              </span>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold">
                Read the perspective <ArrowUpRight className="size-3" aria-hidden="true" />
              </span>
            </span>
            <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
