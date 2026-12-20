import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { chromium } from "playwright";

const site = process.env.STATIC_TEST_URL;
const assetPath = /\/assets\//;
const trackerURL = "https://analytics.guzek.uk/script.js";
const timeout = { timeout: 30_000 };
let browser;
let paintingPath;

before(async () => {
  const sitemap = await (await fetch(`${site}/server-sitemap.xml`)).text();
  paintingPath = sitemap.match(/\/en\/portfolio\/painting\/\d+/)?.[0];
  assert.ok(paintingPath, "The dynamic sitemap contains a localized painting");
  browser = await chromium.launch({
    executablePath: process.env.BROWSER_EXECUTABLE || undefined,
  });
});

after(async () => {
  await browser?.close();
});

test(
  "nginx serves localized content, redirects, and real 404 responses",
  timeout,
  async () => {
    const paths = [
      "/en",
      "/en/about",
      "/en/portfolio",
      "/en/contact",
      paintingPath,
    ];
    for (const path of paths) {
      const response = await fetch(`${site}${path}`, { redirect: "manual" });
      assert.equal(response.status, 200, path);
      const html = await response.text();
      assert.match(html, /<html lang="en"/);
      assert.match(html, /<footer/);
      assert.ok(
        html.includes(
          `rel="canonical" href="https://malarstwo.grzegorzkwiecien.pl${path}"`,
        ),
      );
    }
    const redirect = await fetch(`${site}/contact?paintingId=42`, {
      redirect: "manual",
      headers: { "Accept-Language": "en-GB,pl;q=0.8" },
    });
    assert.equal(redirect.status, 307);
    assert.equal(redirect.headers.get("location"), "/en/contact?paintingId=42");
    for (const locale of ["en", "pl"]) {
      const notFound = await fetch(
        `${site}/${locale}/portfolio/painting/999999999`,
      );
      assert.equal(notFound.status, 404);
      assert.match(await notFound.text(), new RegExp(`<html lang="${locale}"`));
    }
  },
);

test(
  "painting is present without JavaScript and refreshes after hydration",
  timeout,
  async () => {
    const offline = await browser.newContext({ javaScriptEnabled: false });
    try {
      const page = await offline.newPage();
      await page.route(assetPath, (route) =>
        route.request().url().startsWith(site)
          ? route.continue()
          : route.abort(),
      );
      await page.route(trackerURL, (route) => route.abort());
      await page.goto(`${site}${paintingPath}`);
      const originalTitle = await page.locator("h1").innerText();
      assert.ok(originalTitle);
      await page.goto(`${site}/en/contact?paintingId=42`);
      assert.equal(
        await page.locator('button[type="submit"]').isEnabled(),
        false,
      );
    } finally {
      await offline.close();
    }

    const context = await browser.newContext();
    try {
      const page = await context.newPage();
      const errors = [];
      const updatedTitle = "Updated directly in the CMS";
      page.on("pageerror", (error) => errors.push(error.message));
      await page.route(trackerURL, (route) => route.abort());
      const revalidation = new Promise((resolve) => {
        void page.route(/\/items\/Paintings\?/, resolve);
      });
      await page.route(assetPath, (route) =>
        route.request().url().startsWith(site)
          ? route.continue()
          : route.abort(),
      );
      await page.goto(`${site}${paintingPath}`);
      const title = page.locator("h1");
      assert.notEqual(await title.innerText(), updatedTitle);
      const cmsResponse = await revalidation;

      const painting = await page
        .locator("#site-snapshot")
        .evaluate(
          (element) => JSON.parse(element.textContent).content.paintings[0],
        );
      assert.equal(cmsResponse.request().method(), "GET");
      await cmsResponse.fulfill({
        headers: { "Access-Control-Allow-Origin": "*" },
        json: { data: [{ ...painting, description: updatedTitle }] },
      });
      await page
        .getByRole("heading", { name: updatedTitle, exact: true })
        .waitFor();
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  },
);

test(
  "painting inquiry prefills a usable form and valid submission only emits analytics",
  timeout,
  async () => {
    for (const locale of ["en", "pl"]) {
      const context = await browser.newContext();
      try {
        const page = await context.newPage();
        const writes = [];
        const errors = [];
        page.on("pageerror", (error) => errors.push(error.message));
        page.on("request", (request) => {
          if (!["GET", "HEAD"].includes(request.method()))
            writes.push(request.url());
        });
        await page.route(trackerURL, (route) =>
          route.fulfill({
            contentType: "application/javascript",
            body: "window.events = []; window.umami = { track: (...event) => window.events.push(event) };",
          }),
        );
        await page.goto(
          `${site}/${locale}/contact?paintingId=42&paintingTitle=Painting`,
        );
        const content = page.locator('textarea[name="content"]:enabled');
        const prefilled = await content.inputValue();
        assert.match(prefilled, /42/);
        assert.match(prefilled, /Painting/);
        const submit = page.locator('button[type="submit"]');
        await submit.click();
        assert.equal(await page.evaluate(() => window.events.length), 0);
        await page.locator('input[name="name"]').fill("Temporary Test");
        await page.locator('input[name="email"]').fill("example@example.com");
        await page.locator('input[name="phone"]').fill("+48500100200");
        await submit.click();
        const notice =
          locale === "pl"
            ? /tymczasowo niedostępny/
            : /temporarily unavailable/;
        await page.getByText(notice).waitFor();
        assert.equal(await content.inputValue(), prefilled);
        assert.deepEqual(await page.evaluate(() => window.events), [
          [
            "backend-action-unavailable",
            {
              action: "contact-form-submit",
              locale,
              path: `/${locale}/contact`,
            },
          ],
        ]);
        assert.deepEqual(writes, []);
        assert.deepEqual(errors, []);
      } finally {
        await context.close();
      }
    }
  },
);

test(
  "the carousel, painting zoom, and inquiry navigation remain interactive",
  timeout,
  async () => {
    const context = await browser.newContext();
    try {
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.route(trackerURL, (route) => route.abort());
      await page.route(/\/items\//, (route) => route.abort());
      await page.route(assetPath, (route) =>
        route.request().url().startsWith(site)
          ? route.continue()
          : route.abort(),
      );
      await page.goto(`${site}/en`);
      const carousel = page.locator("#portfolio-preview");
      const link = carousel.locator("a");
      const href = await link.getAttribute("href");
      await carousel
        .locator("button")
        .filter({ has: page.locator(".lucide-chevron-right") })
        .click();
      await page.waitForFunction(
        (firstHref) =>
          document
            .querySelector("#portfolio-preview a")
            .getAttribute("href") !== firstHref,
        href,
      );
      await link.click();
      await page.locator("button.cursor-zoom-in").click();
      await page.getByRole("dialog").waitFor();
      await page.keyboard.press("Escape");
      await page.locator('a[href^="/en/contact?paintingId="]').click();
      await page.locator('textarea[name="content"]:enabled').waitFor();
      assert.match(
        await page.locator('textarea[name="content"]').inputValue(),
        /\d+/,
      );
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  },
);
