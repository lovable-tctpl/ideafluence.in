<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project architecture

- Keep the five main TanStack leaf routes, a footer-linked privacy.tsx and reusable sibling detail routes for episodes (dialogues_.$episodeSlug.tsx) and Insights (insights_.$articleSlug.tsx), with a shared root shell; every page needs distinct metadata and consistent navigation.
- Keep shared content, theme resolution and configurable contact destination in the browser-safe site module; no backend is needed for this static publication.
- Theme preference is the only locally persisted state; initialize after hydration to keep server and browser markup consistent.
- Use a configurable mailto contact destination and honest unconfigured states; never simulate delivery.
- Publish only supplied editorial data; keep unreleased videos and unavailable article categories in honest coming-soon states instead of demo content.
- Update privacy.tsx whenever a tracker, embed, outside asset host or browser storage is added or removed, because it names each one.
- Prerender every public page and /sitemap.xml with automatic discovery disabled; content is static and identical for every visitor.
- Hosting is GitHub Pages via .github/workflows/deploy-pages.yml; explicitly set Nitro output to dist/client in vite.config.ts and verify every prerendered page and the sitemap before upload, because external runners otherwise default to .output/public. Router uses trailingSlash "preserve" so subfolder prerender (/about/index.html) succeeds.
- Run scripts/export-assets.ts after external builds to copy pointer media from the public Lovable asset host into matching static paths; GitHub Pages cannot serve Lovable's asset proxy, so validate content type and byte size before publishing.
- Visitor tracking is Google Analytics started once from the root component effect via src/lib/analytics.ts; the public measurement ID lives in the site module with the connector env value taking precedence, because GitHub's runner has no Lovable env. Local and preview hosts are never tracked, and no manual page_view events are sent (GA4 counts route changes itself).
- Episodes, guests and every video live only in src/lib/episodes.ts; approved Insight articles live in src/lib/insights.ts with related content connected by slugs. A video renders only when its status is "public" and its YouTube link parses, so releasing one is a data edit. vite.config.ts and scripts/verify-pages.ts read both lists to prerender and verify each detail page, so keep these files free of "@/" and import.meta imports.
- Canonical and share URLs use site.url (the ideafluence.in custom domain on GitHub Pages) with a trailing slash, matching the prerendered folder paths.
- Generate the sitemap from route staticData decisions and the central episode and Insight lists; omit lastmod until authoritative page-specific timestamps exist, and verify the static XML before GitHub Pages upload.
- Build every page head with pageHead/pageUrl from the site module so canonical and og:url stay self-referencing; pass a share image only as a 1200x630 pointer cropped from a picture that page shows, because unsized or unrelated images break link previews. verify-pages.ts fails the publication on a wrong canonical.
- Guest photographs use identical square display frames with top-aligned cropping where needed; keep bounded widths and the original image files unchanged so portraits stay consistent without dominating the content.
