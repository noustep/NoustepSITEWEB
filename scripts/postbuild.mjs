// Prépare le site pour GitHub Pages : chaque page reçoit son propre index.html
// (adresse directe = réponse 200), plus une page 404 et l'ancienne redirection /fr/voyageurs.
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";

const routes = [
  "partners", "about", "support", "delete-account",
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

// Liens en bio (noustep.com/go/<compte>) : voir scripts/liens-bio.mjs
{
  const { readFileSync } = await import("node:fs");
  const { COMPTES, ADRESSES_COURTES, VERS_LE_SITE, PAGE_BOUTONS, NEWSLETTER_URL, APPLE_APP_ID, APPLE_PROVIDER_TOKEN, ANDROID_PACKAGE } = await import("./liens-bio.mjs");
  const client = readFileSync("src/integrations/supabase/client.ts", "utf8");
  const supabaseUrl = client.match(/SUPABASE_URL\s*=\s*"([^"]+)"/)[1];
  const supabaseKey = client.match(/SUPABASE_PUBLISHABLE_KEY\s*=\s*"([^"]+)"/)[1];

  for (const compte of COMPTES) {
    if (!/^[a-z0-9-]{1,40}$/.test(compte)) throw new Error(`Nom de compte invalide dans liens-bio.mjs : ${compte}`);
    const etiquette = compte.replace(/-/g, "_");
    const ios = `https://apps.apple.com/app/apple-store/id${APPLE_APP_ID}?pt=${APPLE_PROVIDER_TOKEN}&ct=${etiquette}&mt=8`;
    const android = `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}&referrer=${encodeURIComponent(`utm_source=${etiquette}&utm_campaign=bio`)}`;
    const versSite = VERS_LE_SITE.includes(compte);
    const site = `https://noustep.com/?utm_source=${etiquette}&utm_medium=social&utm_campaign=bio`;
    const html = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Noustep — télécharger l'app</title>
<style>body{font-family:system-ui,sans-serif;text-align:center;padding:30vh 20px 0;color:#111;margin:0}img{width:56px;height:56px;border-radius:14px}p{margin:14px 0 0;color:#555}#secours{display:none;margin-top:24px}#secours a,#bloque a{display:block;margin:10px auto;max-width:260px;padding:12px;border-radius:10px;background:#00d48a;color:#000;text-decoration:none;font-weight:600}#bloque{display:none;max-width:320px;margin:0 auto}#bloque h1{font-size:22px;margin:16px 0 6px}#bloque .astuce{margin-top:22px;padding:14px;border-radius:12px;background:#f2f2f2;color:#333;font-size:15px;line-height:1.45}</style>
</head><body>
<img src="/noustep-favicon.png" alt="Noustep">
<p id="ouverture">Ouverture…</p>
<div id="bloque">
<h1>Noustep</h1>
<p>Le « Waze » de l'aéroport ✈️</p>
<a id="bouton" href="#">Télécharger l'app</a>
<div class="astuce">TikTok bloque l'ouverture des stores.<br>Touchez <b>⋯</b> en haut à droite, puis <b>« Ouvrir dans le navigateur »</b>.</div>
</div>
<div id="secours">
<a href="${ios}">App Store (iPhone)</a>
<a href="${android}">Google Play (Android)</a>
</div>
<script>
(function () {
  var ua = navigator.userAgent || "";
  var estIos = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var estAndroid = /Android/i.test(ua);
  var versSite = ${versSite};
  var store = versSite ? "autre" : estIos ? "ios" : estAndroid ? "android" : "autre";
  var estTablette = /iPad/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) || (estAndroid && !/Mobile/i.test(ua));
  var appareil = estTablette ? "tablette" : (estIos || estAndroid) ? "téléphone" : "ordinateur";
  var systeme = estIos ? "iPhone/iPad" : estAndroid ? "Android" : /Windows/i.test(ua) ? "Windows" : /Macintosh|Mac OS X/i.test(ua) ? "Mac" : /Linux/i.test(ua) ? "Linux" : "Autre";
  // App dans laquelle le lien a été ouvert (son navigateur intégré ajoute son nom à l'« identité » du navigateur).
  var appSource = /Instagram/i.test(ua) ? "Instagram"
    : /FBAN|FBAV|FB_IAB|FBIOS/i.test(ua) ? "Facebook"
    : /musical_ly|BytedanceWebview|TikTok/i.test(ua) ? "TikTok"
    : /LinkedInApp/i.test(ua) ? "LinkedIn"
    : /Snapchat/i.test(ua) ? "Snapchat"
    : /Pinterest/i.test(ua) ? "Pinterest"
    : /Twitter/i.test(ua) ? "X"
    : "Navigateur";
  var destination = versSite ? ${JSON.stringify(site)} : estIos ? ${JSON.stringify(ios)} : estAndroid ? ${JSON.stringify(android)} : "https://noustep.com/";
  var parti = false;
  function partir() { if (!parti) { parti = true; location.replace(destination); } }
  // Boutons de secours : seulement si le store ne s'est pas ouvert tout seul.
  setTimeout(function () { document.getElementById("secours").style.display = "block"; }, 3000);
  try {
    fetch(${JSON.stringify(supabaseUrl + "/rest/v1/link_clicks")}, {
      method: "POST", keepalive: true,
      headers: { apikey: ${JSON.stringify(supabaseKey)}, Authorization: "Bearer " + ${JSON.stringify(supabaseKey)},
                 "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ compte: ${JSON.stringify(compte)}, store: store, appareil: appareil, systeme: systeme, app_source: appSource,
        langue: (navigator.language || "").slice(0, 20) || null,
        fuseau: (function () { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || null; } catch (e) { return null; } })() })
    }).catch(function () {});
  } catch (e) {}
  // TikTok bloque l'ouverture automatique des stores : on affiche une page avec un bouton et l'astuce « ⋯ ».
  if (!versSite && appSource === "TikTok" && (estIos || estAndroid)) {
    document.getElementById("ouverture").style.display = "none";
    document.getElementById("bouton").href = destination;
    document.getElementById("bloque").style.display = "block";
    document.body.style.paddingTop = "18vh";
    return;
  }
  partir(); // on part tout de suite : « keepalive » finit d'envoyer le clic en arrière-plan
})();
</script>
</body></html>`;
    // Comptes « vers le site » : pas de redirection (TikTok Android les bloque).
    // La page EST la page d'accueil du site : on note le clic, puis on remet l'adresse sur « / » sans recharger.
    let page = html;
    if (versSite) {
      const enregistrement = html.split("<script>")[1].split("</script>")[0]
        .replace(/partir\(\); \/\/ on part tout de suite[^\n]*/, "history.replaceState(null, \"\", " + JSON.stringify(site.replace("https://noustep.com", "")) + ");")
        .replace(/setTimeout\(function \(\) \{ document\.getElementById\("secours"\)[^\n]*\n/, "");
      page = readFileSync("dist/index.html", "utf8").replace("<head>",
        `<head><meta name="robots" content="noindex, nofollow"><script>${enregistrement}</script>`);
    }
    // Comptes « page à boutons » (ex. TikTok Noustep) : mini page avec « Télécharger l'app » et « Newsletter ».
    if (PAGE_BOUTONS.includes(compte)) {
      const envoyer = (bouton) => `fetch(${JSON.stringify(supabaseUrl + "/rest/v1/link_clicks")}, { method: "POST", keepalive: true,
      headers: { apikey: ${JSON.stringify(supabaseKey)}, Authorization: "Bearer " + ${JSON.stringify(supabaseKey)}, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(Object.assign({ compte: ${JSON.stringify(compte)}, bouton: ${bouton} }, infos())) }).catch(function () {});`;
      page = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Noustep — le Waze de l'aéroport</title>
<style>
body{margin:0;font-family:system-ui,-apple-system,sans-serif;background:#f6f7f6;color:#111;text-align:center}
main{max-width:380px;margin:0 auto;padding:12vh 22px 40px}
img{width:76px;height:76px;border-radius:20px;box-shadow:0 4px 14px rgba(0,0,0,.12)}
h1{font-size:24px;margin:16px 0 4px}p{margin:0 0 28px;color:#555}
a{display:block;margin:0 0 14px;padding:17px 16px;border-radius:14px;font-weight:700;font-size:17px;text-decoration:none}
.app{background:#00d48a;color:#000}.news{background:#fff;color:#111;border:2px solid #111}#astuce{display:none;margin:4px 0 18px;padding:16px;border-radius:14px;background:#fff3c4;color:#222;font-size:16px;line-height:1.5;text-align:left}
</style></head><body><main>
<img src="/noustep-favicon.png" alt="Noustep">
<h1>Noustep</h1>
<p>Le « Waze » de l'aéroport ✈️</p>
<a class="app" id="app" href="${site}">📲 Télécharger l'app Noustep</a>
<div id="astuce">TikTok bloque l'ouverture des stores 😕<br>Pour télécharger l'app :<br>1. Touchez <b>⋯</b> en haut à droite<br>2. Choisissez <b>« Ouvrir dans le navigateur »</b><br>3. Touchez à nouveau <b>« Télécharger l'app »</b></div>
<a class="news" id="news" href="${NEWSLETTER_URL}">💌 Astuces d'experts par newsletter</a>
<iframe id="site" title="Noustep" style="display:none;position:fixed;inset:0;width:100%;height:100%;border:0;background:#fff;z-index:10"></iframe>
<iframe id="formulaire" title="Inscription à la newsletter Noustep" style="display:none;width:100%;height:640px;border:0;border-radius:14px;background:#fff" loading="lazy"></iframe>
</main>
<script>
(function () {
  var ua = navigator.userAgent || "";
  var estIos = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var estAndroid = /Android/i.test(ua);
  var estTablette = /iPad/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) || (estAndroid && !/Mobile/i.test(ua));
  function infos() {
    return { store: "autre",
      appareil: estTablette ? "tablette" : (estIos || estAndroid) ? "téléphone" : "ordinateur",
      systeme: estIos ? "iPhone/iPad" : estAndroid ? "Android" : /Windows/i.test(ua) ? "Windows" : /Macintosh|Mac OS X/i.test(ua) ? "Mac" : /Linux/i.test(ua) ? "Linux" : "Autre",
      app_source: /Instagram/i.test(ua) ? "Instagram" : /FBAN|FBAV|FB_IAB|FBIOS/i.test(ua) ? "Facebook" : /musical_ly|BytedanceWebview|TikTok/i.test(ua) ? "TikTok"
        : /LinkedInApp/i.test(ua) ? "LinkedIn" : /Snapchat/i.test(ua) ? "Snapchat" : /Pinterest/i.test(ua) ? "Pinterest" : /Twitter/i.test(ua) ? "X" : "Navigateur",
      langue: (navigator.language || "").slice(0, 20) || null,
      fuseau: (function () { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || null; } catch (e) { return null; } })() };
  }
  try { ${envoyer("null")} } catch (e) {}
  var dansTikTok = /musical_ly|BytedanceWebview|TikTok/i.test(ua);
  var bouton = document.getElementById("app");
  // Hors TikTok : le bouton mène directement au bon store (avec l'étiquette du compte).
  if (!dansTikTok && (estIos || estAndroid)) bouton.href = estIos ? ${JSON.stringify(ios)} : ${JSON.stringify(android)};
  bouton.addEventListener("click", function (ev) {
    try { ${envoyer('"app"')} } catch (e) {}
    // Dans TikTok, tout lien qui sort de la page est bloqué : on affiche le site noustep.com DANS la page (comme TikTok UGC).
    if (dansTikTok) {
      ev.preventDefault();
      var f = document.getElementById("site");
      if (!f.src) f.src = ${JSON.stringify(site)};
      f.style.display = "block";
    }
  });
  // Newsletter : le formulaire Brevo s'affiche DANS la page (TikTok bloque les liens qui sortent de la page).
  document.getElementById("news").addEventListener("click", function (ev) {
    try { ${envoyer('"newsletter"')} } catch (e) {}
    ev.preventDefault();
    var f = document.getElementById("formulaire");
    if (!f.src) f.src = ${JSON.stringify(NEWSLETTER_URL)};
    f.style.display = "block";
    this.style.display = "none";
    f.scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();
</script>
</body></html>`;
    }
    mkdirSync(`dist/go/${compte}`, { recursive: true });
    writeFileSync(`dist/go/${compte}/index.html`, page);
    for (const [courte, cible] of Object.entries(ADRESSES_COURTES)) {
      if (cible !== compte) continue;
      if (!/^[a-z0-9-]{1,40}$/.test(courte)) throw new Error(`Adresse courte invalide : ${courte}`);
      mkdirSync(`dist/${courte}`, { recursive: true });
      writeFileSync(`dist/${courte}/index.html`, page);
    }
  }
  for (const cible of Object.values(ADRESSES_COURTES)) {
    if (!COMPTES.includes(cible)) throw new Error(`Adresse courte vers un compte inconnu : ${cible}`);
  }
  console.log(`postbuild : ${COMPTES.length} liens en bio (/go/...) prêts`);
}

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
