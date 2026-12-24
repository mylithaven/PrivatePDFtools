# SEO rules (SEO)

- SEO-1: Every page (tool, hub, guide, static) has a unique title (about 30 to 60 characters) and description (70 to 160 characters), written for people, with the main phrase used naturally. Titles end with "| Private Toolkit".
- SEO-2: Each tool page has one h1, a static description of at least 40 words (it is prerendered), and info text (steps, privacy lines, 3 FAQs specific to that tool).
- SEO-3: SITE_URL exists only in src/routeMeta/types.ts. Canonical, og:url and the sitemap all use it. To change the domain, edit only that constant.
- SEO-4: Structured data. Tool pages: WebApplication (free, runs in browser) plus BreadcrumbList. Hub pages: CollectionPage plus ItemList. Guides: Article plus BreadcrumbList. Never add fake ratings, reviews or numbers.
- SEO-5: The sitemap and robots.txt are generated at build. Never edit dist by hand. Only indexable pages go in the sitemap.
- SEO-6: A page in Hindi or Marathi is indexable only if its content is really translated (see TR-6). Otherwise it is noindex and left out of hreflang.
- SEO-7: Internal links must be real <a href> links. Every tool appears in its hub and has related-tool links. Guides link to their tools.
- SEO-8: Guides are 300 to 500 words, in simple language, with honest limits, targeting real searches (for example "reduce PDF under 200 KB"). Add each guide to the guide index, the loader and the sitemap.
- SEO-9: No keyword stuffing, no hidden text, no claims we cannot prove ("number 1", "100% secure").
- SEO-10: Images need alt text. Keep the share image and icons small.
- SEO-11: Do not add heavy scripts. Check PageSpeed after big changes.
- SEO-12: After launch: Search Console, submit the sitemap, request indexing, and check coverage after a week.
- SEO-13: After adding a page, check the built file (dist/<path>/index.html) for title, description, canonical and h1.
