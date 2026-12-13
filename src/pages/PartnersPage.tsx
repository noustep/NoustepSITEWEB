import { useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";
import { partnersContent, PARTNERS_UPDATED, VOLET_KEYS, type VoletKey } from "@/pages/partners";
import { useLanguage } from "@/contexts/LanguageContext";
import noustepLogo from "@/assets/noustep-logo.svg";
import partnersAppFormatsVideo from "@/assets/partners-app-formats-v2.mp4.asset.json";
import partnersInstagramVideo from "@/assets/partners-instagram.mp4.asset.json";
import partnersNewsletterVideo from "@/assets/partners-newsletter-v2.mp4.asset.json";
import partnersHeroImage from "@/assets/partners-hero-v2.jpg.asset.json";

// [Page /partners] Copie localisée (fr, es, pt, de, it, en) — même couverture que la landing
const partnersCopy = {
  fr: {
    back: "Retour à l'accueil",
    seoTitle: "Partenaires – Publicité auprès des voyageurs | Noustep",
    seoDescription:
      "Associez votre marque à Noustep : publicité native dans l’application, vidéos sur les réseaux sociaux et newsletter pour toucher des voyageurs qualifiés.",
    heroKicker: "Noustep for partners",
    heroTitle: "Devenez la référence\ndans votre secteur",
    heroSubtitle: "auprès d'une audience premium et ultra qualifiée",
    sections: [
      {
        number: "01",
        title: "Dans l'appli",
        subtitle: "4 formats de publicités natives",
        description:
          "Votre marque s'intègre naturellement dans l'expérience des voyageurs, au bon moment de leur parcours.",
      },
      {
        number: "02",
        title: "Sur les réseaux sociaux",
        subtitle: "Des vidéos virales et engageantes",
        description:
          "Nous associons votre marque à des contenus pratiques que les voyageurs enregistrent, partagent et commentent avant chaque départ",
      },
      {
        number: "03",
        title: "Dans la Newsletter",
        subtitle: "Avec 35 % de taux d'ouverture",
        description: "Une audience fidèle et attentive, touchée directement dans sa boîte mail chaque mois.",
      },
    ],
    ctaTitle: "Envie d'embarquer ?",
    ctaSubtitle: "Écrivez-nous, on vous présente, à votre rythme, une collaboration sur mesure.",
    ctaButton: "Nous écrire",
  },
  es: {
    back: "Volver al inicio",
    seoTitle: "Socios – Publicidad para viajeros | Noustep",
    seoDescription:
      "Asocia tu marca con Noustep: publicidad nativa en la aplicación, vídeos en redes sociales y newsletter para llegar a viajeros cualificados.",
    heroKicker: "Noustep for partners",
    heroTitle: "Conviértete en la referencia\nde tu sector",
    heroSubtitle: "ante una audiencia premium y ultracualificada",
    sections: [
      {
        number: "01",
        title: "En la app",
        subtitle: "4 formatos de publicidad nativa",
        description:
          "Tu marca se integra de forma natural en la experiencia de los viajeros, en el momento justo de su recorrido.",
      },
      {
        number: "02",
        title: "En Instagram",
        subtitle: "Vídeos virales y atractivos",
        description: "Creamos contenidos que hacen reaccionar a la comunidad y dan visibilidad a tu marca.",
      },
      {
        number: "03",
        title: "En la Newsletter",
        subtitle: "35 % de tasa de apertura",
        description: "Una audiencia fiel y atenta, alcanzada directamente en su bandeja de entrada cada mes.",
      },
    ],
    ctaTitle: "¿Listo para embarcar?",
    ctaSubtitle: "Escríbenos y construyamos juntos una colaboración a medida.",
    ctaButton: "Hazte socio",
  },
  pt: {
    back: "Voltar ao início",
    seoTitle: "Parceiros – Publicidade para viajantes | Noustep",
    seoDescription:
      "Associe a sua marca à Noustep: publicidade nativa na aplicação, vídeos nas redes sociais e newsletter para alcançar viajantes qualificados.",
    heroKicker: "Noustep for partners",
    heroTitle: "Torne-se a referência\ndo seu setor",
    heroSubtitle: "junto de um público premium e ultraqualificado",
    sections: [
      {
        number: "01",
        title: "Na app",
        subtitle: "4 formatos de publicidade nativa",
        description:
          "A sua marca integra-se naturalmente na experiência dos viajantes, no momento certo do seu percurso.",
      },
      {
        number: "02",
        title: "No Instagram",
        subtitle: "Vídeos virais e envolventes",
        description: "Criamos conteúdos que fazem a comunidade reagir e dão visibilidade à sua marca.",
      },
      {
        number: "03",
        title: "Na Newsletter",
        subtitle: "Newsletter mensal — 35 % de taxa de abertura",
        description: "Um público fiel e atento, alcançado diretamente na sua caixa de correio todos os meses.",
      },
    ],
    ctaTitle: "Pronto para embarcar?",
    ctaSubtitle: "Escreva-nos e construímos juntos uma colaboração à medida.",
    ctaButton: "Torne-se parceiro",
  },
  de: {
    back: "Zurück zur Startseite",
    seoTitle: "Partner – Werbung für Reisende | Noustep",
    seoDescription:
      "Präsentieren Sie Ihre Marke mit Noustep: native Werbung in der App, Videos in sozialen Netzwerken und ein Newsletter für qualifizierte Reisende.",
    heroKicker: "Noustep for partners",
    heroTitle: "Werden Sie die Referenz\nin Ihrer Branche",
    heroSubtitle: "bei einem Premium- und hochqualifizierten Publikum",
    sections: [
      {
        number: "01",
        title: "In der App",
        subtitle: "4 native Werbeformate",
        description:
          "Ihre Marke fügt sich natürlich in das Erlebnis der Reisenden ein, genau zum richtigen Moment ihrer Reise.",
      },
      {
        number: "02",
        title: "Auf Instagram",
        subtitle: "Virale und mitreißende Videos",
        description: "Wir erstellen Inhalte, die die Community begeistern und Ihrer Marke Sichtbarkeit verschaffen.",
      },
      {
        number: "03",
        title: "Im Newsletter",
        subtitle: "Monatlicher Newsletter — 35 % Öffnungsrate",
        description: "Ein treues und aufmerksames Publikum, jeden Monat direkt im Posteingang erreicht.",
      },
    ],
    ctaTitle: "Bereit zum Abheben?",
    ctaSubtitle: "Schreiben Sie uns — wir bauen gemeinsam eine maßgeschneiderte Zusammenarbeit auf.",
    ctaButton: "Partner werden",
  },
  it: {
    back: "Torna alla home",
    seoTitle: "Partner – Pubblicità per viaggiatori | Noustep",
    seoDescription:
      "Associa il tuo brand a Noustep: pubblicità nativa nell’app, video sui social e newsletter per raggiungere viaggiatori qualificati.",
    heroKicker: "Noustep for partners",
    heroTitle: "Diventa il punto di riferimento\ndel tuo settore",
    heroSubtitle: "per un pubblico premium e ultra qualificato",
    sections: [
      {
        number: "01",
        title: "Nell'app",
        subtitle: "4 formati di pubblicità nativa",
        description:
          "Il tuo brand si integra naturalmente nell'esperienza dei viaggiatori, nel momento giusto del loro percorso.",
      },
      {
        number: "02",
        title: "Su Instagram",
        subtitle: "Video virali e coinvolgenti",
        description: "Creiamo contenuti che fanno reagire la community e danno visibilità al tuo brand.",
      },
      {
        number: "03",
        title: "Nella Newsletter",
        subtitle: "Newsletter mensile — 35 % di tasso di apertura",
        description: "Un pubblico fedele e attento, raggiunto direttamente nella sua casella di posta ogni mese.",
      },
    ],
    ctaTitle: "Pronto a partire?",
    ctaSubtitle: "Scrivici e costruiamo insieme una collaborazione su misura.",
    ctaButton: "Diventa partner",
  },
  en: {
    back: "Back to home",
    seoTitle: "Partners – Advertise to travellers | Noustep",
    seoDescription:
      "Partner with Noustep to reach a qualified travel audience through native in-app advertising, social media videos and our monthly newsletter.",
    heroKicker: "Noustep for partners",
    heroTitle: "Become the reference\nin your industry",
    heroSubtitle: "for a premium, highly qualified audience",
    sections: [
      {
        number: "01",
        title: "In the app",
        subtitle: "4 native ad formats",
        description: "Your brand fits naturally into the travellers' experience, at the right moment of their journey.",
      },
      {
        number: "02",
        title: "On Instagram",
        subtitle: "Viral and engaging videos",
        description:
          "We connect your brand with actionable content that travelers save, share, and engage with before every flight",
      },
      {
        number: "03",
        title: "In the Newsletter",
        subtitle: "35% open rate",
        description: "A loyal and attentive audience, reached directly in their inbox every month.",
      },
    ],
    ctaTitle: "Ready for take-off?",
    ctaSubtitle: "Write to us and let's build a tailor-made collaboration together.",
    ctaButton: "Write to us",
  },
} as const;

type PartnersLang = keyof typeof partnersCopy;

// [Page /partners] Ordre demandé : 1) formats pubs dans l'app, 2) vidéos Instagram, 3) Newsletter
const partnerVideos = [partnersAppFormatsVideo.url, partnersInstagramVideo.url, partnersNewsletterVideo.url];

// [Page /partners] Mêmes caractéristiques que le BTN de la landing : mailto support@noustep.com,
// objet « Contact partenaire », corps avec les 3 lignes à compléter
// Objet propre à chaque volet, pour savoir quel volet amène les contacts.
const partnerMailto = (subject: string) =>
  `mailto:support@noustep.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    "Nom de la structure :\nNuméro de téléphone :\nDisponibilités pour un 1er échange :",
  )}`;

// [Page /partners] Vidéo en lecture automatique quand elle devient visible au scroll
// (muette, donc l'autoplay est autorisé) ; mise en pause quand elle sort de l'écran
const AutoPlayVideo = ({ src }: { src: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            /* Le navigateur peut refuser la lecture automatique. */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  // preload="auto" : la 1ère image de la vidéo s'affiche immédiatement (pas d'écran noir avant la lecture)
  return <video ref={videoRef} src={src} className="h-full w-full" playsInline preload="auto" muted loop />;
};

// [Page /partners] Couleurs des cartes (bénéfices, preuve)
const tints = ["bg-landing-blush", "bg-landing-butter", "bg-landing-mint-soft", "bg-landing-sky-soft"];

const SITE = "https://noustep.com";

// Position de défilement à appliquer après un changement d'onglet (voir onTabClick).
let pendingScrollTop: number | null = null;

// [Page /partners] 3 volets, chacun à sa propre adresse : /partners/marques, /partners/entreprises,
// /partners/service-client. /partners affiche le volet « Marques » (adresse canonique : /partners/marques).
const PartnersPage = ({ volet = "marques" }: { volet?: VoletKey }) => {
  const { language } = useLanguage();
  const lang = (language as PartnersLang) in partnersCopy ? (language as PartnersLang) : "fr";
  const copy = partnersCopy[lang];
  const content = partnersContent[lang] ?? partnersContent.fr;
  const v = content.volets[volet];
  const url = `${SITE}/partners/${volet}`;
  const tabsRef = useRef<HTMLElement>(null);

  // Changement d'onglet : si on avait défilé sous les onglets, le nouveau volet s'ouvre juste sous eux
  // (pas de retour tout en haut de page, pas d'arrivée au milieu du nouveau texte).
  useEffect(() => {
    if (pendingScrollTop !== null) {
      window.scrollTo({ top: pendingScrollTop, behavior: "instant" as ScrollBehavior });
      pendingScrollTop = null;
    }
  }, [volet]);
  // Mobile : la barre d'onglets défile horizontalement ; on y centre l'onglet actif pour qu'il soit lisible.
  const tabsListRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const list = tabsListRef.current;
    const active = list?.querySelector<HTMLElement>('[aria-current="page"]')?.parentElement;
    if (list && active && list.scrollWidth > list.clientWidth) {
      list.scrollLeft = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2;
    }
  }, [volet]);
  const onTabClick = () => {
    // Position naturelle de la barre d'onglets = bas du hero (la barre collée en haut ne la donne plus).
    const hero = tabsRef.current?.parentElement?.previousElementSibling as HTMLElement | null;
    if (!hero) return;
    const top = hero.offsetTop + hero.offsetHeight;
    pendingScrollTop = window.scrollY > top ? top : null;
  };

  const updated = new Intl.DateTimeFormat(lang, { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${PARTNERS_UPDATED}T12:00:00`),
  );

  // [SEO/GEO] Données structurées : l'organisation, le service de ce volet et ses questions fréquentes.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE}/#organization`,
        name: "Noustep",
        url: `${SITE}/`,
        logo: `${SITE}/noustep-favicon.png`,
        description: content.definition,
        email: "support@noustep.com",
      },
      {
        "@type": "Service",
        name: v.serviceName,
        description: v.seoDescription,
        url,
        provider: { "@id": `${SITE}/#organization` },
        audience: { "@type": "BusinessAudience", audienceType: v.audience },
        areaServed: "Europe",
      },
      {
        "@type": "FAQPage",
        mainEntity: v.faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <>
      {/* [SEO /partners] Balises propres à chaque volet, localisées comme son contenu. */}
      <Helmet>
        <title>{v.seoTitle}</title>
        <meta name="description" content={v.seoDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Noustep" />
        <meta property="og:title" content={v.seoTitle} />
        <meta property="og:description" content={v.seoDescription} />
        <meta property="og:url" content={url} />
        <meta name="twitter:title" content={v.seoTitle} />
        <meta name="twitter:description" content={v.seoDescription} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <div className="min-h-svh bg-landing-paper text-landing-ink font-landing-body">
      {/* [Page /partners] Hero avec image de fond : l'image se poursuit derrière la topbar (voile sombre pour la lisibilité) */}
      <section className="relative overflow-clip bg-landing-black text-white">
        <img
          src={partnersHeroImage.url}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-landing-black/60" aria-hidden="true" />
        <header className="relative">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-10">
            <Link to="/" aria-label="Noustep">
              <img src={noustepLogo} alt="Noustep" className="h-7 w-auto md:h-9" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4" />
              {copy.back}
            </Link>
          </div>
        </header>
        <div className="relative mx-auto max-w-4xl px-5 pb-14 pt-12 text-center md:px-10 md:pb-20 md:pt-16">
          <p className="font-landing text-sm uppercase tracking-[0.3em] text-white/60">{copy.heroKicker}</p>
          <h1 className="mt-4 font-baloo-landing font-bold text-4xl leading-tight md:text-6xl">{content.heroTitle}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-semibold leading-relaxed text-white/90 md:text-2xl">
            {content.heroSubtitle}
          </p>
        </div>
      </section>

      {/* [Page /partners] Sélecteur de volets : toujours visible au défilement ; chaque onglet est un lien vers son adresse */}
      <div className="sticky top-0 z-30 border-b border-landing-ink/10 bg-landing-paper/95 backdrop-blur">
        <nav ref={tabsRef} aria-label={content.tabsLabel} className="mx-auto max-w-6xl px-3 py-3 md:px-8">
          <ul ref={tabsListRef} className="flex gap-2 overflow-x-auto [scrollbar-width:none] md:grid md:grid-cols-3 md:gap-3">
            {VOLET_KEYS.map((key) => {
              const t = content.volets[key];
              const active = key === volet;
              return (
                <li key={key} className="shrink-0 md:shrink">
                  <NavLink
                    to={`/partners/${key}`}
                    aria-current={active ? "page" : undefined}
                    onClick={onTabClick}
                    className={`block rounded-2xl px-4 py-2.5 transition-colors md:px-5 md:py-3 ${
                      active ? "bg-landing-black text-white" : "bg-white text-landing-ink hover:bg-landing-mist"
                    }`}
                  >
                    <span className="block whitespace-nowrap font-landing text-sm font-bold uppercase tracking-wide md:text-base">
                      {t.tab}
                    </span>
                    <span className={`hidden text-sm md:block ${active ? "text-white/75" : "text-landing-ink/60"}`}>
                      {t.tagline}
                    </span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-10 md:space-y-10 md:px-8 md:py-14">
        {/* Titre du volet et introduction */}
        <section className="mx-auto max-w-3xl text-center">
          <h2 className="font-landing text-3xl uppercase leading-tight md:text-5xl">{v.title}</h2>
          {v.intro.map((p) => (
            <p key={p.slice(0, 24)} className="mt-5 text-left text-lg leading-relaxed text-landing-ink/80">
              {p}
            </p>
          ))}
        </section>

        {/* Bénéfices */}
        <section aria-labelledby="benefits-title">
          <h3 id="benefits-title" className="mb-6 text-center font-landing text-2xl uppercase md:text-3xl">
            {v.benefitsTitle}
          </h3>
          <div className={`grid gap-4 md:gap-6 ${v.benefits.length === 4 ? "sm:grid-cols-2" : "md:grid-cols-3"}`}>
            {v.benefits.map(([title, text], i) => (
              <div key={title} className={`rounded-2xl p-6 md:p-8 ${tints[i % tints.length]}`}>
                <h4 className="font-landing text-xl font-bold text-landing-black">{title}</h4>
                <p className="mt-2 leading-relaxed text-landing-black/80">{text}</p>
              </div>
            ))}
          </div>
          {v.extra && (
            <div className="mt-6 rounded-2xl bg-white p-6 md:p-8">
              <h4 className="font-landing text-xl font-bold">{v.extra.title}</h4>
              <p className="mt-2 leading-relaxed text-landing-ink/80">{v.extra.text}</p>
            </div>
          )}
        </section>

        {/* Volet Marques : les 3 canaux avec leurs vidéos (fond clair / blanc en alternance) */}
        {v.channelsTitle && (
          <section aria-labelledby="channels-title" className="space-y-6 md:space-y-10">
            <h3 id="channels-title" className="pt-4 text-center font-landing text-2xl uppercase md:text-3xl">
              {v.channelsTitle}
            </h3>
            {copy.sections.map((section, index) => (
              <div
                key={section.number}
                className={`rounded-3xl md:rounded-[2.5rem] ${index % 2 === 0 ? "bg-landing-mist" : "bg-white"}`}
              >
                <div
                  className={`grid items-center gap-8 p-6 md:grid-cols-2 md:gap-12 md:p-12 ${
                    index % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className={index % 2 === 1 ? "md:text-right" : ""}>
                    <p className="font-landing text-5xl font-extrabold leading-none text-landing-mint md:text-6xl">{section.number}</p>
                    <h4 className="mt-4 font-landing text-3xl uppercase leading-tight md:text-4xl">{section.title}</h4>
                    <p className="mt-2 text-lg font-semibold text-landing-ink/80 md:text-xl">{section.subtitle}</p>
                    <p className="mt-4 leading-relaxed text-landing-ink/70">{section.description}</p>
                  </div>
                  <div className="overflow-hidden rounded-2xl bg-landing-black shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]">
                    <AutoPlayVideo src={partnerVideos[index]} />
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Comment ça marche : 3 étapes */}
        <section aria-labelledby="steps-title" className="rounded-3xl bg-white p-6 md:rounded-[2.5rem] md:p-12">
          <h3 id="steps-title" className="mb-6 font-landing text-2xl uppercase md:mb-8 md:text-3xl">{v.stepsTitle}</h3>
          <ol className="grid gap-6 md:grid-cols-3 md:gap-8">
            {v.steps.map(([title, text], i) => (
              <li key={title}>
                <span className="font-landing text-4xl font-extrabold text-landing-mint">{i + 1}</span>
                <h4 className="mt-2 font-landing text-lg font-bold">{title}</h4>
                <p className="mt-1 leading-relaxed text-landing-ink/75">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Preuve : témoignage client (guillemets) ou cas d'usage (étiquette, sans guillemets) */}
        <section aria-labelledby="proof-title" className="mx-auto max-w-3xl">
          <h3 id="proof-title" className="mb-5 text-center font-landing text-2xl uppercase md:text-3xl">
            {v.proof.kind === "case" ? content.proofCaseTitle : content.proofQuoteTitle}
          </h3>
          {v.proof.kind === "case" ? (
            <article className="rounded-2xl bg-landing-sky-soft p-6 md:p-10">
              <span className="mb-3 inline-block rounded-full bg-landing-black px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                {content.caseTag}
              </span>
              <p className="text-lg leading-snug text-landing-black md:text-xl">{v.proof.text}</p>
              <p className="mt-5 font-bold text-landing-black">{v.proof.author}</p>
            </article>
          ) : (
            <figure className="rounded-2xl bg-landing-butter p-6 md:p-10">
              <blockquote className="text-lg leading-snug text-landing-black md:text-xl">« {v.proof.text} »</blockquote>
              <figcaption className="mt-5 font-bold text-landing-black">{v.proof.author}</figcaption>
            </figure>
          )}
        </section>

        {/* Questions fréquentes : questions formulées comme on les pose à Google ou à une IA */}
        <section aria-labelledby="faq-title" className="mx-auto max-w-3xl">
          <h3 id="faq-title" className="mb-5 font-landing text-2xl uppercase md:text-3xl">{content.faqTitle}</h3>
          <div className="divide-y divide-landing-ink/10 rounded-2xl bg-white">
            {v.faq.map(([q, a]) => (
              <div key={q} className="p-5 md:p-6">
                <h4 className="font-landing text-lg font-bold">{q}</h4>
                <p className="mt-2 leading-relaxed text-landing-ink/75">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* [GEO] Définition de Noustep, liens vers les autres volets et date de mise à jour */}
        <section aria-labelledby="about-title" className="mx-auto max-w-3xl text-sm text-landing-ink/70">
          <h3 id="about-title" className="font-landing text-base font-bold uppercase text-landing-ink">{content.aboutTitle}</h3>
          <p className="mt-2 leading-relaxed">{content.definition}</p>
          <p className="mt-4">
            {content.seeAlso} :{" "}
            {VOLET_KEYS.filter((k) => k !== volet).map((k, i) => (
              <span key={k}>
                {i > 0 && " · "}
                <Link to={`/partners/${k}`} className="font-semibold text-landing-ink underline underline-offset-2">
                  {content.volets[k].tab}
                </Link>
              </span>
            ))}
          </p>
          <p className="mt-2">
            {content.updated} <time dateTime={PARTNERS_UPDATED}>{updated}</time>
          </p>
        </section>
      </main>

      {/* [Page /partners] CTA final : bouton mailto, objet propre au volet */}
      <section className="rounded-t-3xl bg-landing-mist text-landing-ink md:rounded-t-[2.5rem]">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center md:px-10 md:py-24">
          <h2 className="font-landing text-3xl uppercase leading-tight md:text-4xl">{v.ctaTitle}</h2>
          <p className="mx-auto mt-4 max-w-xl text-landing-ink/70 md:text-lg">{v.ctaText}</p>
          <a
            href={partnerMailto(v.mailSubject)}
            className="mt-8 inline-flex min-w-64 max-w-full items-center justify-center gap-2.5 rounded-2xl bg-landing-black/85 px-12 py-4 text-white shadow-[0_4px_0_rgba(0,0,0,0.35)] transition-colors hover:bg-landing-black/70"
          >
            <span className="text-base font-semibold">{v.ctaButton}</span>
          </a>
        </div>
      </section>
      </div>
    </>
  );
};

export default PartnersPage;
