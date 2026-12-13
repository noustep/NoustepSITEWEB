// [Pré-rendu] Génère le HTML de chaque page après la construction du site, pour que les robots
// qui n'exécutent pas JavaScript (ChatGPT, Claude, Perplexity…) lisent le contenu.
// Les pages sont rendues en français (langue principale). Le site de test garde son « noindex ».
import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join } from "node:path";
import { chromium } from "playwright";

const DIST = "dist";
const ROUTES = ["/", "/partners", "/partners/marques", "/partners/entreprises", "/partners/service-client", "/about", "/support", "/delete-account",
  "/terms-of-service", "/privacy-policy", "/cookie-policy", "/sales-terms"];
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".json": "application/json",
  ".mp4": "video/mp4", ".woff2": "font/woff2", ".ttf": "font/ttf", ".ico": "image/x-icon", ".txt": "text/plain" };

// Petit serveur local qui sert dist/ comme GitHub Pages (dossier/index.html).
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  let file = join(DIST, p);
  if (p.endsWith("/") || !extname(p)) file = join(DIST, p, "index.html");
  if (!existsSync(file)) file = join(DIST, "404.html");
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(4321, r));

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const context = await browser.newContext({
  locale: "fr-FR",
  userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 noustep-prerender",
  viewport: { width: 1366, height: 900 },
});
const results = [];
for (const route of ROUTES) {
  const page = await context.newPage();
  await page.goto(`http://localhost:4321${route}`, { waitUntil: "load" });
  await page.waitForFunction(() => !document.documentElement.classList.contains("js-boot")
    && document.querySelector("#root")?.children.length > 0, null, { timeout: 30000 });
  await page.waitForTimeout(800); // laisse Helmet poser le titre et les balises de la page
  const html = "<!doctype html>\n" + await page.evaluate(() => document.documentElement.outerHTML);
  const words = await page.evaluate(() => document.querySelector("#root").innerText.split(/\s+/).length);
  results.push({ route, html, words });
  await page.close();
}
await browser.close();
server.close();

for (const { route, html, words } of results) {
  const dir = join(DIST, route);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "index.html"), html);
  // [SEO] GitHub Pages redirige /about vers /about/ quand seul le dossier existe : Google signale alors
  // « Page avec redirection ». Un fichier about.html est servi directement à /about (règle prioritaire).
  if (route !== "/") await writeFile(join(DIST, `${route.slice(1)}.html`), html);
  console.log(`prerender : ${route.padEnd(18)} ${words} mots`);
}
