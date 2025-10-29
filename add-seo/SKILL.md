---
name: add-seo
description: Implement or audit technical SEO and link previews in HTML, Vite and Next.js. Use for meta tags, canonical URLs, redirects, robots.txt, noindex, sitemaps, JSON-LD, Open Graph, Twitter Cards, or when links show the wrong image on WhatsApp or a page should stay out of Google.
---

# Add SEO

Read the route tree, visible copy, existing head, public assets, origin configuration and deployment rules. Check the built response when possible. For an audit, report findings with route, evidence and suggested fix. Edit only when asked.

Use [HTML and Vite](references/html.md) for static pages or [Next.js](references/next.md) for framework metadata. Keep one owner for each tag.

## Decide what each URL represents

| Page | Search | Sharing |
| --- | --- | --- |
| Public, distinct content | Self-canonical, eligible for sitemap | Use the preferred URL and page-specific preview |
| Tracking parameters or a duplicate | Point to the preferred equivalent and list only that URL | Share the clean URL |
| Public result meant only for sharing | Crawlable with noindex, omit from sitemap | Keep the identifier that selects the result and its preview |
| Private content | Require authorization and omit from sitemap | Never expose private fields in metadata or image endpoints |
| Removed or missing content | Return 404 or 410, omit from sitemap | Avoid a successful homepage response for a missing resource |

Use the verified production origin, including any base path. Check existing deployment settings before asking for a missing domain. Keep an unresolved origin explicit and report it before release. Never ship a guessed hostname, preview host or localhost as canonical.

For permanent moves, prefer a server-side 301 or 308 to the final equivalent. Align internal links, redirects, canonical and sitemap, including slash policy. Keep meaningful query parameters. Use noindex for exclusion and canonical for duplicates.

## Write the head

- Write in the page's language. Describe the actual task or content in a specific title and a concise description. Use visible facts. Search engines may rewrite both. Skip keyword lists and arbitrary character targets.
- Match document language and social locale, e.g. `pt-BR` and `pt_BR`. Preserve responsive viewport, zoom, icons, theme color and manifest where applicable.
- Use Open Graph for site name, type, locale, URL, title, description and image. Social copy can highlight a different detail from search copy. Use `summary_large_image` for a wide preview and provide Twitter title, description, image and alt. Add handles only when verified.
- Prefer an existing branded 1200 × 630 PNG or JPEG. Verify actual dimensions, MIME type and absolute public URL. Describe the image in alt text. If an asset is missing, create it within scope or report the gap. Never reference a nonexistent file.

## Indexing and structured data

Check both HTML robots directives and HTTP `X-Robots-Tag`. Crawlers must reach a page to read noindex. Blocking it in robots.txt can leave its URL in search. Keep preview deployments protected without carrying their restrictions into production.

For sites with a sitemap, include only canonical, indexable URLs returning 200. Generate entries from published content, use real modification dates or omit them, and reference the absolute sitemap URL in the origin's robots.txt. A single static page rarely needs a new generator.

Add JSON-LD only when the content supports a specific type. For a product, use the visible name and real offers with price and currency. Omit invented ratings, availability and reviews. Parse the emitted JSON and compare it with the page. Use the [Rich Results Test](https://search.google.com/test/rich-results) for eligible public pages when appropriate.

## Verify before finishing

Run the project checks and production build. Inspect the HTTP response before client JavaScript for representative routes, including a duplicate, missing URL and share-only result where relevant. Verify status, redirect destination, one title and description, canonical, robots and preview tags. Fetch the image and confirm it returns an image body, not fallback HTML. Check robots.txt and sitemap against the route decisions.

Report what was tested locally and what still requires deployment, recrawling or a platform preview. A valid head does not guarantee indexing or a specific snippet.
