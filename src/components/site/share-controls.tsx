import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { shareLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

export function ShareControls({
  label,
  title,
  url,
  className,
}: {
  label: string;
  title: string;
  url: string;
  className?: string;
}) {
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  };
  return (
    <div role="group" aria-label={label} className={cn("border-t border-border pt-7", className)}>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <span className="w-full text-xs font-semibold sm:w-auto">{label}</span>
        <Button
          type="button"
          onClick={copyLink}
          className="editorial-button"
          aria-label={copy === "copied" ? "Link copied" : "Copy link"}
        >
          {copy === "copied" ? <Check aria-hidden="true" /> : <Link2 aria-hidden="true" />}
          {copy === "copied" ? "Link copied" : "Copy link"}
        </Button>
        {shareLinks(title, url).map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...(link.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex min-h-11 items-center text-xs underline underline-offset-4 hover:text-accent"
          >
            {link.label}
            {link.newTab && <span className="sr-only"> (opens in a new tab)</span>}
          </a>
        ))}
      </div>
      <p role="status" className={copy === "failed" ? "mt-3 text-xs break-all" : "sr-only"}>
        {copy === "copied" && "Link copied"}
        {copy === "failed" && `Your browser blocked copying. The link is ${url}`}
      </p>
    </div>
  );
}
