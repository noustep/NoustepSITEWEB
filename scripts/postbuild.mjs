// Prépare le site pour GitHub Pages : chaque page reçoit son propre index.html
// (adresse directe = réponse 200), plus une page 404 et l'ancienne redirection /fr/voyageurs.
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";

const routes = [
  "partners", "partners/marques", "partners/entreprises", "partners/service-client", "about", "support", "delete-account",
  "terms-of-service", "privacy-policy", "cookie-policy", "sales-terms",
];
for (const r of routes) {
  mkdirSync(`dist/${r}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/${r}/index.html`);
}
copyFileSync("dist/index.html", "dist/404.html");

const redirect = `<!doctype html><html><head><meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=/"><link rel="canonical" href="https://noustep.com/">
<script>location.replace("/")</script></head><body></body></html>`;
mkdirSync("dist/fr/voyageurs", { recursive: true });
writeFileSync("dist/fr/voyageurs/index.html", redirect);
console.log(`postbuild : ${routes.length} pages + 404 + redirection prêtes`);

// Site de test (dépôt NoustepWEBapp → test.noustep.com) : invisible pour les moteurs de recherche.
if (process.env.SITE_ENV === "test") {
  const { readdirSync, readFileSync, statSync } = await import("node:fs");
  const walk = (d) => readdirSync(d).flatMap((f) => {
    const p = `${d}/${f}`;
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });
  for (const f of walk("dist")) {
    writeFileSync(f, readFileSync(f, "utf8").replace("<head>", '<head><meta name="robots" content="noindex, nofollow">'));
  }
  writeFileSync("dist/robots.txt", "User-agent: *\nDisallow: /\n");
  console.log("postbuild : mode TEST (noindex)");
}
