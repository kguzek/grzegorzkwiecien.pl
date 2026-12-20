# Grzegorz Kwiecień — portfolio

The frontend is a static Vite site. Directus provides public content and images.

See [Third-party notices](THIRD_PARTY_NOTICES.md) for attribution and full
license texts. The deployed site publishes the license texts at `/licenses/`.

## Development

Use Node.js 22.12+ (or 24) and pnpm 10. Set `DIRECTUS_PUBLIC_URL` in `.env`
(see `.env.template`), then run:

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000. `VITE_DIRECTUS_PUBLIC_URL` can override the
Directus URL for the frontend. The URL must be reachable by the build and
through the public browser; no CMS token is needed. Directus must permit
anonymous reads of published content and allow the website origin through
CORS. Directus About entries contain trusted rich HTML from CMS editors. The example Directus setup is in `compose.yaml`.

## Build and deploy

```sh
pnpm build
pnpm start
```

`dist/` contains the complete deployable frontend. The build fetches both
locales from Directus and generates HTML for each localized page, painting,
and category, plus localized 404 pages, sitemaps and robots.txt. A failed
CMS build request fails the build. After hydration, CMS pages recheck
their data with anonymous GET requests and keep the baked content if the
CMS is unreachable or a response fails validation. Run a fresh build when
CMS changes should also appear in search results and without JavaScript.

For GitHub Pages setup and custom-domain cutover, see the
[GitHub Pages deployment guide](docs/github-pages.md).

Serve `dist/` at the site root with an index document of `index.html`. Use
unprefixed routes such as `/` and `/portfolio` for Polish and `/en` routes
for English. Existing `/pl` routes serve the same Polish HTML and point to
the unprefixed canonical URLs in their metadata. Navigation, language links
and sitemaps use the canonical paths. The homepage always serves Polish,
regardless of browser language or cookies.

Use `nginx.conf` (adjust `root` and `listen` if needed) for localized HTTP 404
responses. Hosts with a single `404.html` serve the Polish fallback first;
after hydration the site reads the requested path to show the appropriate
language or fetch a newly published CMS entry, keeping the original URL.
`pnpm start` previews the artifact with Vite; use nginx to test production
HTTP routing. To build the included nginx image:

```sh
docker build --build-arg DIRECTUS_PUBLIC_URL=https://cms.grzegorzkwiecien.pl \
  -f Containerfile -t gkp-portfolio .
docker run --rm -p 3000:3000 gkp-portfolio
```

Run `pnpm exec playwright install chromium` and `pnpm test:static` after
building to check the artifact against nginx and a default-document static
host, with and without JavaScript, and to exercise CMS updates and the contact form.

The inquiry link still prefills the contact form and form validation still
runs. Submitting valid data shows a localized temporarily-unavailable
message and records the Umami event `backend-action-unavailable` with
`action: contact-form-submit`. No form values are sent or added to analytics. Umami excludes query parameters from pageview URLs.

## License and rights

The original website code is released under the MIT License; see
[LICENSE](LICENSE).

Copyright in the paintings, photographs and other images of Grzegorz
Kwiecień's works—whether served by the CMS, shown on the website, included
in this repository, or present in its history—belongs to Grzegorz Kwiecień.
All rights reserved. No permission is granted to copy, redistribute, modify,
or otherwise reuse those materials, in whole or in part, except to view the
website or with the rights holder's prior written permission. The MIT license
does not apply to them.

This website was created at the request of Grzegorz Kwiecień. Social-media
trademarks belong to their respective owners; see
[Third-party notices](THIRD_PARTY_NOTICES.md).
