# GitHub Pages deployment

`.github/workflows/cd.yml` builds and tests the Vite artifact, uploads only
`dist/`, and deploys through GitHub's official Pages actions. Pushes to `main`
deploy automatically; the workflow can also be run manually on `main`. Feature
branches and pull requests cannot deploy production through this workflow.

## One-time setup and cutover

1. In this repository's **Settings → Pages**, choose **GitHub Actions** as the
   publishing source.
2. Set the custom domain to **malarstwo.grzegorzkwiecien.pl**. The workflow checks
   this setting and refuses to publish a root-relative build under a repository
   subpath such as `/grzegorz-kwiecien-portfolio/`. Adding a `CNAME` file alone does
   not configure a custom domain for an Actions deployment.
3. Keep the public repository variable `DIRECTUS_PUBLIC_URL` set to
   `https://cms.grzegorzkwiecien.pl`, or to the public CMS used for production.
   This is a public build URL, not a credential. No CMS write token, mail key,
   deployment PAT, or other application secret is needed.
4. Restrict the `github-pages` deployment environment to `main`. Merge the static
   migration PR and inspect the **CD** workflow. A failed build
   or artifact test prevents deployment; the previously deployed site remains.
5. Once ready to move traffic, change the DNS record for
   `malarstwo.grzegorzkwiecien.pl` to a `CNAME` pointing to **kguzek.github.io**
   (without the repository name). Remove conflicting records for that hostname.
   Keep the existing server available until DNS propagation and Pages certificate
   provisioning have completed, then enable **Enforce HTTPS** in Pages settings.

Preparing this workflow does not merge the PR, configure Pages settings, or
change production DNS. Those are separate cutover steps.

## Static hosting behavior

Pages serves the generated directory index documents directly: `/` and other
unprefixed paths are Polish, `/en` paths are English, and `/pl` paths are Polish
aliases with canonical metadata pointing to their unprefixed equivalents.
These documents work without JavaScript and are independent of browser language
and cookies.

Unknown URLs serve the root `404.html` with HTTP 404. This document starts in
Polish; after hydration it uses the requested path to show an English 404 where
appropriate or fetch a newly published CMS entry without changing the URL. Search
engines and visitors without JavaScript receive the last build's content; rebuild
after CMS changes to update those documents.

CMS images and post-hydration read-only refreshes still use the public Directus
origin. Keep that origin reachable and allow the website origin through CORS.
The deployed artifact itself has no application server or backend writes.

## Related: Gerpol's two domains

One Pages site cannot publish different websites at two unrelated custom domains
such as `das-profiteam-berlin.de` and `traum-bad-berlin.de`. A custom domain and its
`www` alias are supported, but the alias redirects to the canonical domain.
Pages cannot execute the old hostname proxy or the replacement nginx maps.

To move both variants to Pages, use one Pages site/deployment repository per
custom domain and publish the appropriate static homepage/404 plus shared assets
at each site's root. The React source can remain together in `gerpol-websites`;
the second repository can be a deployment target rather than a duplicate source
project. Keeping both domains in one nginx container remains supported without
this split. Deploying only Das Profiteam to Pages does not require moving Traum
Bad or changing its DNS.

## Official references

- [Custom Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [Managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [Unsupported domain combinations](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/troubleshooting-custom-domains-and-github-pages#custom-domain-names-that-are-unsupported)
