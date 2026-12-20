import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import { after, before, test } from "node:test";
import { chromium } from "playwright";

const site = process.env.STATIC_TEST_URL;
const assetPath = /\/assets\//;
const trackerURL = "https://analytics.guzek.uk/script.js";
const timeout = { timeout: 30_000 };
let browser;
let paintingPath;

async function fillContactDetails(page) {
  await page.locator('input[name="name"]').fill("Temporary Test");
  await page.locator('input[name="email"]').fill("example@example.com");
  await page.locator('input[name="phone"]').fill("+48500100200");
}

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
    for (const [language, expected] of [
      ["en;q=0,fr", "/pl"],
      ["fr,de,en-US;q=.8", "/en"],
      ["fr,pl-PL;q=.9,en-US;q=.8", "/pl"],
      ["fr,EN-GB;q=.9,pl;q=.8", "/en"],
      ["en-US;q=0,en;q=.8", "/en"],
    ]) {
      const response = await fetch(site, {
        redirect: "manual",
        headers: { "Accept-Language": language },
      });
      assert.equal(response.headers.get("location"), expected, language);
    }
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
      const firstPage = Promise.withResolvers();
      await page.route(/\/items\/Paintings\?/, async (route) => {
        const { searchParams } = new URL(route.request().url());
        if (searchParams.get("offset") === "0") firstPage.resolve(route);
        else await route.fulfill({ json: { data: [] } });
      });
      await page.route(assetPath, (route) =>
        route.request().url().startsWith(site)
          ? route.continue()
          : route.abort(),
      );
      await page.goto(`${site}${paintingPath}`);
      const title = page.locator("h1");
      assert.notEqual(await title.innerText(), updatedTitle);
      const cmsResponse = await firstPage.promise;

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
        const paintingTitle = "Łódź, Światło i śnieg";
        const query = new URLSearchParams({ paintingId: "42", paintingTitle });
        await page.goto(`${site}/${locale}/contact?${query}`);
        const content = page.locator('textarea[name="content"]:enabled');
        const prefilled = await content.inputValue();
        assert.match(prefilled, /42/);
        assert.ok(prefilled.includes(paintingTitle));
        const submit = page.locator('button[type="submit"]');
        await submit.click();
        assert.equal(await page.evaluate(() => window.events.length), 0);
        await fillContactDetails(page);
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
      const englishPainting = new URL(page.url());
      const polishPainting = englishPainting.pathname.replace(
        /^\/en\//,
        "/pl/",
      );
      await page.getByRole("link", { name: "Switch to Polski" }).click();
      await page.waitForURL(`${site}${polishPainting}`);
      await page.getByRole("link", { name: "Switch to English" }).click();
      await page.waitForURL(englishPainting.href);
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

test(
  "CMS pagination reads every row even when Directus caps a page at one item",
  timeout,
  async () => {
    const page = await browser.newPage();
    try {
      await page.route(trackerURL, (route) => route.abort());
      await page.route(assetPath, (route) =>
        route.request().url().startsWith(site)
          ? route.continue()
          : route.abort(),
      );
      await page.route(/\/items\/(Categories|Paintings)\?/, async (route) => {
        const url = new URL(route.request().url());
        assert.equal(url.searchParams.get("sort"), "sort,id");
        const offset = Number(url.searchParams.get("offset"));
        const categories = [
          { id: 2, name: "Test landscapes" },
          { id: 3, name: "Second category" },
        ];
        const paintings = ["First live painting", "Second live painting"].map(
          (description, index) => ({
            id: 100001 + index,
            description,
            year: null,
            width: null,
            height: null,
            image: "901c0a23-8a0e-42b3-b8aa-b2d9ba083c97",
            columns: 1,
            rows: 1,
            available: true,
            paints: [],
            category: categories[0],
            material: { id: 1, name: "Canvas" },
            status: "published",
          }),
        );
        const paintingId = url.searchParams.get("filter[id]");
        const items = url.pathname.endsWith("/Categories")
          ? categories
          : paintings.filter(
              ({ id }) => paintingId === null || id === Number(paintingId),
            );
        await route.fulfill({
          json: { data: items.slice(offset, offset + 1) },
        });
      });
      await page.goto(`${site}/en/portfolio/category/2`);
      await page.getByText("Second category", { exact: true }).waitFor();
      await page
        .getByRole("heading", { name: "First live painting" })
        .waitFor();
      await page
        .getByRole("heading", { name: "Second live painting" })
        .waitFor();
      const newPainting = await page.goto(
        `${site}/en/portfolio/painting/100002`,
      );
      assert.equal(newPainting.status(), 404);
      await page
        .getByRole("heading", { name: "Second live painting" })
        .waitFor();
    } finally {
      await page.close();
    }
  },
);

test(
  "browser CMS revalidation times out and leaves the baked painting visible",
  timeout,
  async () => {
    const page = await browser.newPage();
    try {
      await page.clock.install();
      await page.route(trackerURL, (route) => route.abort());
      await page.route(assetPath, (route) =>
        route.request().url().startsWith(site)
          ? route.continue()
          : route.abort(),
      );
      const held = Promise.withResolvers();
      await page.route(/\/items\/Paintings\?/, held.resolve);
      const failed = page.waitForEvent("requestfailed", {
        predicate: (request) => request.url().includes("/items/Paintings?"),
      });
      await page.goto(`${site}${paintingPath}`);
      const request = await held.promise;
      const title = await page.locator("h1").innerText();
      await page.clock.fastForward(16_000);
      assert.match((await failed).failure().errorText, /ABORTED/);
      assert.equal(await page.locator("h1").innerText(), title);
      await request.abort().catch(() => {});
    } finally {
      await page.close();
    }
  },
);

test(
  "Umami pageview and event URLs exclude the contact search parameters",
  timeout,
  async () => {
    const page = await browser.newPage();
    try {
      const autoPageview = Promise.withResolvers();
      const unavailableEvent = Promise.withResolvers();
      await page.route("https://analytics.guzek.uk/api/send", async (route) => {
        const request = route.request();
        if (request.method() === "POST") {
          const { payload } = request.postDataJSON();
          if (!payload.name) autoPageview.resolve(payload);
          if (payload.name === "backend-action-unavailable")
            unavailableEvent.resolve(payload);
        }
        await route.fulfill({
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "OPTIONS, POST",
            "Access-Control-Allow-Headers": "*",
          },
          json: {},
        });
      });
      await page.goto(
        `${site}/en/contact?paintingId=42&paintingTitle=Do-not-track-this`,
      );
      await autoPageview.promise;
      await fillContactDetails(page);
      await page.locator('button[type="submit"]').click();
      await page.getByText(/temporarily unavailable/).waitFor();
      const tracked = await unavailableEvent.promise;
      for (const payload of [await autoPageview.promise, tracked]) {
        const url = new URL(payload.url, site);
        assert.equal(url.pathname, "/en/contact");
        assert.equal(url.search, "");
      }
      assert.deepEqual(tracked.data, {
        action: "contact-form-submit",
        locale: "en",
        path: "/en/contact",
      });
    } finally {
      await page.close();
    }
  },
);

test(
  "absent, invalid, throwing, and rejecting Umami trackers do not affect the form",
  timeout,
  async () => {
    for (const tracker of [
      "absent",
      "malformed",
      "throw",
      "reject",
      "delayedReject",
    ]) {
      const page = await browser.newPage();
      try {
        const errors = [];
        const release = Promise.withResolvers();
        page.on("pageerror", (error) => errors.push(error.message));
        await page.route(trackerURL, async (route) => {
          if (tracker === "absent") return route.abort();
          if (tracker === "delayedReject") await release.promise;
          const implementation = {
            malformed: "true",
            throw: '() => { throw new Error("Tracker failed"); }',
            reject: '() => Promise.reject(new Error("Tracker rejected"))',
            delayedReject:
              '() => { window.sent++; return Promise.reject(new Error("Tracker rejected")); }',
          }[tracker];
          await route.fulfill({
            contentType: "application/javascript",
            body: `window.sent = 0; window.umami = { track: ${implementation} };`,
          });
        });
        await page.goto(`${site}/en/contact`, {
          waitUntil: tracker === "delayedReject" ? "domcontentloaded" : "load",
        });
        await fillContactDetails(page);
        await page
          .locator('textarea[name="content"]')
          .fill("A valid contact form test message.");
        await page.locator('button[type="submit"]').click();
        await page.getByText(/temporarily unavailable/).waitFor();
        if (tracker === "delayedReject") {
          release.resolve();
          await page.waitForFunction(() => window.sent === 1);
        }
        await page.evaluate(() => new Promise(requestAnimationFrame));
        assert.deepEqual(errors, [], tracker);
      } finally {
        await page.close();
      }
    }
  },
);

test(
  "a plain static host selects the root locale and recovers generic 404 routes",
  timeout,
  async () => {
    const types = {
      ".html": "text/html",
      ".js": "application/javascript",
      ".css": "text/css",
      ".svg": "image/svg+xml",
    };
    // Only serve files, directory index documents and the generic error page.
    // This deliberately provides no nginx language or path rules.
    const server = createServer(async (request, response) => {
      const { pathname } = new URL(request.url, "http://localhost");
      const extension = extname(pathname);
      const file = extension ? pathname : join(pathname, "index.html");
      try {
        const body = await readFile(join("dist", file));
        response.writeHead(200, {
          "Content-Type": types[extname(file)] ?? "application/octet-stream",
        });
        response.end(body);
      } catch (error) {
        if (error.code !== "ENOENT") {
          response.writeHead(500).end();
          return;
        }
        response.writeHead(404, { "Content-Type": "text/html" });
        response.end(await readFile("dist/404.html"));
      }
    });
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const plainSite = `http://127.0.0.1:${server.address().port}`;
    const offline = await browser.newContext({ javaScriptEnabled: false });
    const context = await browser.newContext({ locale: "en-GB" });
    try {
      const noJsPage = await offline.newPage();
      await noJsPage.goto(plainSite);
      assert.equal(
        await noJsPage
          .getByRole("link", { name: "Polski" })
          .getAttribute("href"),
        "/pl",
      );
      assert.equal(
        await noJsPage
          .getByRole("link", { name: "English" })
          .getAttribute("href"),
        "/en",
      );

      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.route(trackerURL, (route) => route.abort());
      await page.route(assetPath, (route) =>
        route.request().url().startsWith(plainSite)
          ? route.continue()
          : route.abort(),
      );
      await page.route(/\/items\//, (route) => route.abort());
      await page.goto(`${plainSite}/?source=plain#top`);
      await page.waitForURL(`${plainSite}/en?source=plain#top`);

      await context.addCookies([
        { name: "NEXT_LOCALE", value: "pl", url: plainSite },
      ]);
      await page.goto(`${plainSite}/?source=cookie`);
      await page.waitForURL(`${plainSite}/pl?source=cookie`);

      await page.goto(`${plainSite}/contact?paintingId=42`);
      await page.waitForURL(`${plainSite}/pl/contact?paintingId=42`);

      const english404 = await page.goto(`${plainSite}/en/missing-page`);
      assert.equal(english404.status(), 404);
      await page.getByText("Not found", { exact: true }).waitFor();
      assert.equal(await page.locator("html").getAttribute("lang"), "en");
      assert.equal(
        await page
          .getByRole("link", { name: "Back to homepage" })
          .getAttribute("href"),
        "/en",
      );

      const polish404 = await page.goto(`${plainSite}/pl/missing-page`);
      assert.equal(polish404.status(), 404);
      await page.getByText("Nie znaleziono", { exact: true }).waitFor();
      assert.equal(await page.locator("html").getAttribute("lang"), "pl");

      const paintingDocument = await readFile(
        join("dist", paintingPath, "index.html"),
        "utf8",
      );
      const snapshot = paintingDocument.match(
        /id="site-snapshot" type="application\/json">(.*?)<\/script>/s,
      );
      const painting = JSON.parse(snapshot[1]).content.paintings[0];
      const newPainting = {
        ...painting,
        id: 100003,
        description: "New painting on the plain static host",
      };
      await page.route(/\/items\/Paintings\?/, (route) => {
        const params = new URL(route.request().url()).searchParams;
        const data =
          params.get("offset") === "0" && params.get("filter[id]") === "100003"
            ? [newPainting]
            : [];
        return route.fulfill({ json: { data } });
      });
      const newRoute = await page.goto(
        `${plainSite}/en/portfolio/painting/100003`,
      );
      assert.equal(newRoute.status(), 404);
      await page
        .getByRole("heading", { name: newPainting.description })
        .waitFor();
      assert.equal(await page.locator("html").getAttribute("lang"), "en");
      assert.deepEqual(errors, []);
    } finally {
      await Promise.all([offline.close(), context.close()]);
      await new Promise((resolve) => server.close(resolve));
    }
  },
);
