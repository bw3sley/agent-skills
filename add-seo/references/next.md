# Next.js

Check the installed version and router. For the App Router, reuse the site's URL helper for `metadataBase` and the sitemap. Keep shared title defaults and a title template in the layout. Put route-specific values in the page's static `metadata` or server-side `generateMetadata`. Avoid inheriting the homepage canonical on distinct pages.

- A page's `openGraph` or `twitter` object replaces the parent's, it is not merged. Repeat `type`, `siteName`, `locale` and `card` in the override. Check file conventions such as `opengraph-image.tsx` and `twitter-image.tsx` before declaring images twice.
- Check that `robots.ts` or `robots.txt` doesn't disallow the path of the preview image, such as `/api/og/`. Twitterbot obeys it, and a longer `Allow` rule wins.
- Keep viewport settings in the viewport export. Use existing `robots.ts` and `sitemap.ts` conventions or static public files, with one source per endpoint. Keep client interactions below the server metadata boundary.
- In version 15 and later `searchParams` is a Promise, so `await` it. Take the first value when the parameter repeats.
- For a share URL such as `/?r=<id>`, validate the identifier and public visibility. Give it a self-canonical along with noindex. Generate title, URL and image from the same record. Keep the result out of search when requested, while leaving the homepage indexable. Verify two IDs produce distinct previews and test invalid IDs. Check caching and avoid leaking private values.
- Serialize JSON-LD with `JSON.stringify(data).replace(/</g, "\\u003c")` inside an `application/ld+json` script. Never interpolate raw user strings into script markup.
- For the Pages Router, follow the existing `next/head` pattern and render route metadata in the initial response. Keep the current router.

Test the production server with a normal request and a preview crawler user agent such as `Twitterbot`. Metadata may stream for browsers. Check what the crawler receives before concluding tags are missing. For static exports, inspect the generated HTML and hosting status codes.
