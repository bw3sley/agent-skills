# HTML and Vite

For a single public page, write the tags in the source HTML head. Keep charset early and use the existing language and formatting. For example, a pt-BR word game could use these two angles:

```html
<title>Palavreco – Jogo de palavras para 3 a 12 pessoas</title>
<meta property="og:title" content="Palavreco – Quem é o camaleão?" />
```

Use `name` for description and `twitter:*`, `property` for `og:*`, and a link with `rel="canonical"`. Use `og:image:type`, width, height and alt for the matching image. Reuse existing preview generation scripts where available. Check that a static file is served at the expected path after deployment.

For a Vite SPA, inspect the HTML delivered for two distinct public routes. A client-side head update alone cannot give a non-JavaScript preview crawler different cards. Use existing static entries, prerendering or server-rendered responses. If hosting serves one shell for every route, explain this limitation before changing the rendering architecture.

A one-page site gets a `robots.txt` and a one-URL `sitemap.xml` as plain files in `public/`. Keep `<title>` descriptive even when `og:title` is deliberately different. Check the built HTML, public files and hosting rewrites, including the server config in the Dockerfile or `nginx.conf`. A fallback that returns index.html for a missing PNG, sitemap or unknown page hides errors. Preserve valid client routes when adjusting fallback behavior.
