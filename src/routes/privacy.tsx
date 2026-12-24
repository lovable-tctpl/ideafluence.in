import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { PageHeading } from "@/components/site/editorial";
import { pageHead, site } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: true },
  component: Privacy,
  head: () =>
    pageHead(
      "Privacy | Ideafluence",
      "How ideafluence.in handles visitor statistics, YouTube videos, cookies, sharing links and the messages you send us by email.",
      "/privacy",
    ),
});

function Outside({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-foreground underline underline-offset-4"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Topic({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="article-layout border-t border-border py-10">
      <h2 className="font-editorial text-[28px] font-normal leading-tight">{title}</h2>
      <div className="prose text-[15px]">{children}</div>
    </section>
  );
}

function Privacy() {
  return (
    <>
      <PageHeading
        label="Privacy"
        title="What this site collects, and what it doesn’t."
        description="Ideafluence has no accounts, no comments and no newsletter sign-up. We do measure visits, and some pages use services from other companies. This page explains each one."
      />
      <div className="site-width py-14">
        <p className="mb-10 text-xs text-muted-foreground">
          Last updated <time dateTime="2026-12-24">24 December 2026</time>
        </p>

        <Topic title="Visitor statistics">
          <p>
            We use Google Analytics to understand which pages are read, how people find us, their
            approximate location, and the browser and type of device they use. It may also record
            actions such as scrolling, playing a video or opening a link to another site.
          </p>
          <p>
            Google Analytics starts when you open the site. It sets cookies whose names begin with
            _ga. They distinguish one browser from another and last for up to two years. You can
            delete or block them in your browser, or use{" "}
            <Outside href="https://tools.google.com/dlpage/gaoptout">
              Google’s opt-out add-on
            </Outside>
            .
          </p>
          <p>
            Google receives this information and processes it for us.{" "}
            <Outside href="https://policies.google.com/privacy">Google’s privacy policy</Outside>{" "}
            explains how it handles data.
          </p>
        </Topic>

        <Topic title="Videos and fonts">
          <p>
            Our episodes are hosted on YouTube, which belongs to Google. The preview pictures on
            episode pages come from YouTube’s servers. The video player itself loads only when you
            press play or choose a chapter, and we use YouTube’s privacy-enhanced player. Once it
            loads, YouTube receives information about your visit and may store data in your browser.
          </p>
          <p>
            The site’s typeface is delivered by Google Fonts. As with any request for a file, your
            browser shares its IP address and basic browser details with Google when it loads these
            pictures and fonts.
          </p>
        </Topic>

        <Topic title="Links and sharing">
          <p>
            Our Instagram shorts, LinkedIn links and sharing links are ordinary links. Nothing from
            Instagram, LinkedIn or WhatsApp loads on this site. If you open one of those links, that
            company’s own privacy policy applies.
          </p>
          <p>
            The copy link button places the page’s address on your clipboard. It sends us nothing.
          </p>
        </Topic>

        <Topic title="Contacting us">
          <p>
            The form on our{" "}
            <Link to="/contact" className="text-foreground underline underline-offset-4">
              Contact page
            </Link>{" "}
            opens a draft in your own email app. This website does not send or store what you type.
          </p>
          <p>
            If you send the email, your address and message reach our mailbox like any other email.
          </p>
        </Topic>

        <Topic title="Saved in your browser">
          <p>
            If you switch between light and dark mode, we save that choice in your browser so the
            site looks the same next time. It is not sent to us. Clearing this site’s data in your
            browser removes it.
          </p>
        </Topic>

        <Topic title="Where the site is hosted">
          <p>
            ideafluence.in is hosted on GitHub Pages. GitHub logs and stores visitors’ IP addresses
            for security purposes.{" "}
            <Outside href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
              GitHub’s privacy statement
            </Outside>{" "}
            has the details.
          </p>
          <p>
            A copy of this site is also available at a lovable.app address, hosted by Lovable, the
            service we use to build it. The rest of this section applies only to that copy.
          </p>
          <p>
            On that copy, Lovable’s analytics records the pages visited, where visitors came from,
            their country, browser, operating system and device type, how long they stay, how fast
            pages load, errors, and which buttons and links are clicked. It uses no cookies, stores
            nothing on your device, doesn’t keep IP addresses and doesn’t identify you. Detailed
            data is kept for 90 days and daily summaries for a year.
          </p>
          <p>
            We record clicks and other actions there for every visitor, unless your browser sends a
            Global Privacy Control signal. We count basic visit statistics for every visitor: pages
            visited, time on page, page speed and errors. Lovable collects this data for us.{" "}
            <Outside href="https://lovable.dev/privacy">Lovable’s privacy policy</Outside> explains
            how it handles it.
          </p>
          <p>
            Lovable’s hosting sets a strictly necessary cookie. It makes sure every page you load
            comes from the same version of the site. It holds no information about you and expires
            within 7 days. A short-lived security cookie may also be set to tell people apart from
            automated traffic.
          </p>
        </Topic>

        <Topic title="Questions">
          <p>
            Write to{" "}
            <a
              href={`mailto:${site.contactEmail}`}
              className="text-foreground underline underline-offset-4"
            >
              {site.contactEmail}
            </a>{" "}
            with any question about this page or your information.
          </p>
        </Topic>
      </div>
    </>
  );
}
