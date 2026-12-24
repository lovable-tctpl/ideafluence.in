import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading, Eyebrow, MailLink } from "@/components/site/editorial";
import { contactHref, pageHead, site } from "@/lib/site";
import conversation from "@/assets/conversation.webp.asset.json";
import shareImage from "@/assets/conversation-share.jpg.asset.json";
export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  component: Contact,
  head: () =>
    pageHead(
      "Contact Ideafluence | Let’s explore what matters",
      "Have an idea worth exploring, a perspective worth sharing or a conversation worth having? Connect with Ideafluence about ideas and collaborations.",
      "/contact",
      shareImage.url,
    ),
});
function Contact() {
  const [notice, setNotice] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const href = contactHref(
      site.contactEmail,
      String(data.get("name") ?? ""),
      String(data.get("email") ?? ""),
      String(data.get("subject") ?? ""),
      String(data.get("message") ?? ""),
    );
    if (!href) {
      setNotice(
        "Our contact email is not available yet. No message has been sent. Please check back soon.",
      );
      return;
    }
    window.location.href = href;
    setNotice(
      "Your email app will open with your message. Please send it there to complete your enquiry.",
    );
  }
  return (
    <>
      <PageHeading
        label="Get in touch"
        title="Let’s explore what matters."
        description="Have an idea worth exploring, a perspective worth sharing or a conversation worth having?"
      />
      <section className="section site-width article-layout">
        <div>
          <Eyebrow>Start a conversation</Eyebrow>
          <div className="prose mt-6">
            <p>
              Ideafluence is interested in connecting with people building, researching, leading,
              challenging and exploring ideas across AI, technology, business, leadership and
              society.
            </p>
            <p>
              If you have a perspective, an idea, a collaboration or a conversation worth exploring,
              we would love to hear from you.
            </p>
          </div>
          <img
            src={conversation.url}
            alt="Two chairs and microphones ready for a thoughtful conversation"
            width={1448}
            height={1086}
            fetchPriority="high"
            className="mt-8 h-auto w-full max-w-md"
          />
          <div className="mt-9 border-t border-border pt-6">
            <span className="status">Direct</span>
            <p className="mt-3">
              <MailLink href={`mailto:${site.contactEmail}`}>{site.contactEmail}</MailLink>
            </p>
            <nav aria-label="Connect on social media" className="mt-4 flex flex-wrap gap-5">
              {[
                { label: "YouTube", url: site.youtubeUrl },
                { label: "LinkedIn", url: site.linkedinUrl },
                { label: "Instagram", url: site.instagramUrl },
              ].map(({ label, url }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs underline underline-offset-4"
                >
                  {label}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <label>
              Name
              <input
                className="form-input"
                name="name"
                autoComplete="name"
                required
                minLength={2}
                placeholder="Your name"
              />
            </label>
            <label>
              Email
              <input
                className="form-input"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Your email address"
              />
            </label>
          </div>
          <label>
            Subject
            <input
              className="form-input"
              name="subject"
              required
              placeholder="What would you like to explore?"
            />
          </label>
          <label>
            Message
            <textarea
              className="form-input min-h-44 resize-y"
              name="message"
              required
              minLength={10}
              placeholder="Tell us about your idea, perspective or collaboration."
            />
          </label>
          <div>
            <Button type="submit" className="editorial-button">
              <Mail /> Compose email <ArrowUpRight />
            </Button>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Your email app opens with the message ready to send. Nothing is stored or sent by this
              website.{" "}
              <Link to="/privacy" className="underline underline-offset-4 hover:text-foreground">
                How we handle privacy
              </Link>
            </p>
          </div>
          {notice && (
            <p role="status" className="border-l-2 border-accent pl-4 text-sm leading-relaxed">
              {notice}
            </p>
          )}
        </form>
      </section>
    </>
  );
}
