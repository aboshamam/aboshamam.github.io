# Switching to a custom domain

The site is built on https://aboshamam.github.io with a custom domain in mind. When a domain is bought, this is the one pass.

## What is relative already
- Every internal link, navigation item, footer link, CSS and image path is root-relative (`/eg/`, `/assets/site.css`).
  Nothing depends on the host name, so no page has to be rebuilt.

## Where the absolute address appears (must be changed on the switch)
1. `sitemap.xml` - every `<loc>`.
2. `robots.txt` - the `Sitemap:` line.
3. Every page's `<link rel="canonical">`.
4. Every page's `<link rel="alternate" hreflang="...">` set.
5. Every page's Open Graph and Twitter tags: `og:url`, `og:image`, `twitter:image`.
6. Every page's JSON-LD: `@id`, `url`, `item`, `sameAs` values that start with the host.
7. `assets/*.jpg` share cards carry the address in the artwork (og-home.jpg, og-home2.jpg, og-edition.jpg,
   og-hse.jpg, og-home2-en.jpg, og-hse-en.jpg, and the seven sample `assets/og.jpg` files) - regenerate if the
   printed address must change.
8. `/hse/` and `/hse-en/` carry the older canonical and OG tags from the same generator.
9. GitHub repository settings: Pages custom domain, and the `CNAME` file at the repository root.
10. Search Console: add the new property, verify, submit the new sitemap, and keep the old property for the redirects.

## Suggested switch
1. Buy the domain and add `CNAME` at the repo root with the bare host.
2. Point DNS at GitHub Pages, enable HTTPS.
3. Re-run the page generator with `BASE` set to the new host, plus the sitemap and robots lines.
4. Add 301 redirects from the github.io host if the registrar or a small Cloudflare rule can do it;
   otherwise keep the github.io pages live and canonical to the new host.
5. Verify the new property in Search Console, submit `/sitemap.xml`, request indexing for `/`, `/en/`,
   `/updates/`, `/membership/` and the edition pages.

Last updated: 2026-12-27
