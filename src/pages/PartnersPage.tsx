import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";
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

// [Page /partners] 3 blocs : 2 témoignages clients anonymisés (pas de logo) + 1 cas d'usage,
// présenté comme un exemple (étiquette, sans guillemets) et non comme un témoignage. Textes localisés.
const brandTints = ["bg-landing-blush", "bg-landing-butter", "bg-landing-mint-soft", "bg-landing-sky-soft", "bg-landing-lilac"];
const brandTestimonials = {
  fr: {
    title: "Ils ont embarqué avec nous",
    caseTag: "Cas d'usage",
    items: [
      ["Marque d'accessoire de voyage", "Une équipe réactive et des formats qui s'intègrent naturellement à l'expérience des voyageurs."],
      ["Entreprise — Direction des ressources humaines", "Proposer Noustep à nos équipes, pour leurs déplacements professionnels comme pour leurs voyages personnels, réduit leur charge mentale à l'aéroport. Pour nous, c'est aussi moins de retards et de frais imprévus."],
      ["Service client d'une marque du voyage", "Bagage abîmé, retard, question sur un produit : Noustep oriente le voyageur vers la bonne solution au bon moment, avec des conseils de prévention signés par la marque avant le départ. Résultat attendu : moins de contacts au service client et un lien durable entre deux achats.", "case"],
    ],
  },
  en: {
    title: "They came on board with us",
    caseTag: "Use case",
    items: [
      ["Travel accessories brand", "A responsive team and formats that fit naturally into the traveller experience."],
      ["Company — Human resources", "Offering Noustep to our teams, for business trips as well as personal travel, eases their mental load at the airport. For us, it also means fewer delays and unexpected costs."],
      ["Customer service of a travel brand", "Damaged bag, delay, product question: Noustep guides travellers to the right solution at the right moment, with prevention tips signed by the brand before departure. Expected result: fewer customer service contacts and a lasting relationship between purchases.", "case"],
    ],
  },
  es: {
    title: "Embarcaron con nosotros",
    caseTag: "Caso de uso",
    items: [
      ["Marca de accesorios de viaje", "Un equipo ágil y formatos que se integran de forma natural en la experiencia del viajero."],
      ["Empresa — Recursos humanos", "Ofrecer Noustep a nuestros equipos, tanto para sus viajes de trabajo como personales, reduce su carga mental en el aeropuerto. Para nosotros, también supone menos retrasos y gastos imprevistos."],
      ["Atención al cliente de una marca de viajes", "Equipaje dañado, retraso, duda sobre un producto: Noustep orienta al viajero hacia la solución adecuada en el momento oportuno, con consejos de prevención firmados por la marca antes de la salida. Resultado esperado: menos contactos con atención al cliente y una relación duradera entre compras.", "case"],
    ],
  },
  pt: {
    title: "Embarcaram connosco",
    caseTag: "Caso de uso",
    items: [
      ["Marca de acessórios de viagem", "Uma equipa reativa e formatos que se integram naturalmente na experiência dos viajantes."],
      ["Empresa — Recursos humanos", "Oferecer a Noustep às nossas equipas, tanto nas viagens de trabalho como nas pessoais, reduz a sua carga mental no aeroporto. Para nós, significa também menos atrasos e despesas imprevistas."],
      ["Apoio ao cliente de uma marca de viagens", "Bagagem danificada, atraso, dúvida sobre um produto: a Noustep orienta o viajante para a solução certa no momento certo, com conselhos de prevenção assinados pela marca antes da partida. Resultado esperado: menos contactos com o apoio ao cliente e uma relação duradoura entre compras.", "case"],
    ],
  },
  de: {
    title: "Sie sind mit uns an Bord gegangen",
    caseTag: "Anwendungsfall",
    items: [
      ["Marke für Reisezubehör", "Ein reaktionsschnelles Team und Formate, die sich natürlich ins Reiseerlebnis einfügen."],
      ["Unternehmen — Personalabteilung", "Wenn wir Noustep unseren Teams für Dienstreisen und private Reisen anbieten, sinkt ihre mentale Belastung am Flughafen. Für uns bedeutet das auch weniger Verspätungen und unvorhergesehene Kosten."],
      ["Kundenservice einer Reisemarke", "Beschädigtes Gepäck, Verspätung, Produktfrage: Noustep führt Reisende im richtigen Moment zur passenden Lösung, mit Präventionstipps der Marke schon vor dem Abflug. Erwartetes Ergebnis: weniger Kundenservice-Anfragen und eine dauerhafte Bindung zwischen zwei Käufen.", "case"],
    ],
  },
  it: {
    title: "Sono saliti a bordo con noi",
    caseTag: "Caso d'uso",
    items: [
      ["Marchio di accessori da viaggio", "Un team reattivo e formati che si integrano in modo naturale nell'esperienza dei viaggiatori."],
      ["Azienda — Risorse umane", "Offrire Noustep ai nostri team, sia per le trasferte di lavoro sia per i viaggi personali, riduce il loro carico mentale in aeroporto. Per noi significa anche meno ritardi e spese impreviste."],
      ["Servizio clienti di un marchio di viaggi", "Bagaglio danneggiato, ritardo, domanda su un prodotto: Noustep indirizza il viaggiatore verso la soluzione giusta al momento giusto, con consigli di prevenzione firmati dal marchio prima della partenza. Risultato atteso: meno contatti con il servizio clienti e un legame duraturo tra un acquisto e l'altro.", "case"],
    ],
  },
} as const;

// [Page /partners] Ordre demandé : 1) formats pubs dans l'app, 2) vidéos Instagram, 3) Newsletter
const partnerVideos = [partnersAppFormatsVideo.url, partnersInstagramVideo.url, partnersNewsletterVideo.url];

// [Page /partners] Mêmes caractéristiques que le BTN de la landing : mailto support@noustep.com,
// objet « Contact partenaire », corps avec les 3 lignes à compléter
const partnerMailto = `mailto:support@noustep.com?subject=${encodeURIComponent(
  "Contact partenaire",
)}&body=${encodeURIComponent("Nom de la marque :\nNuméro de téléphone :\nDisponibilités pour un 1er échange :")}`;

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

const PartnersPage = () => {
  const { language } = useLanguage();
  const copy = partnersCopy[(language as PartnersLang) in partnersCopy ? (language as PartnersLang) : "fr"];
  const brands = brandTestimonials[(language as PartnersLang) in brandTestimonials ? (language as PartnersLang) : "fr"];

  return (
    <>
      {/* [SEO /partners] Balises propres à cette page, localisées comme son contenu. */}
      <Helmet>
        <title>{copy.seoTitle}</title>
        <meta name="description" content={copy.seoDescription} />
        <link rel="canonical" href="https://noustep.com/partners" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Noustep" />
        <meta property="og:title" content={copy.seoTitle} />
        <meta property="og:description" content={copy.seoDescription} />
        <meta property="og:url" content="https://noustep.com/partners" />
        <meta name="twitter:title" content={copy.seoTitle} />
        <meta name="twitter:description" content={copy.seoDescription} />
      </Helmet>
      <div className="min-h-svh bg-landing-paper text-landing-ink font-landing-body overflow-x-clip">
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
        <div className="relative mx-auto max-w-4xl px-5 pb-16 pt-14 text-center md:px-10 md:pb-24 md:pt-20">
          <p className="font-landing text-sm uppercase tracking-[0.3em] text-white/60">{copy.heroKicker}</p>
          {/* [Page /partners] Titre sur deux lignes : le \n de la copie est rendu via whitespace-pre-line */}
          <h1 className="mt-4 whitespace-pre-line font-baloo-landing font-bold text-4xl leading-tight md:text-6xl">
            {copy.heroTitle}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-2xl font-bold leading-relaxed text-white md:text-3xl">
            {copy.heroSubtitle}
          </p>
        </div>
      </section>

      {/* [Page /partners] 3 sections vidéo alternées (fond clair / blanc) */}
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-10 md:space-y-10 md:px-8 md:py-16">
        {copy.sections.map((section, index) => (
          <section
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
                <h2 className="mt-4 font-landing text-3xl uppercase leading-tight md:text-4xl">{section.title}</h2>
                <p className="mt-2 text-lg font-semibold text-landing-ink/80 md:text-xl">{section.subtitle}</p>
                <p className="mt-4 leading-relaxed text-landing-ink/70">{section.description}</p>
              </div>
              <div className="overflow-hidden rounded-2xl bg-landing-black shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]">
                <AutoPlayVideo src={partnerVideos[index]} />
              </div>
            </div>
          </section>
        ))}

        {/* [Page /partners] Section témoignages BtoB — type de marque à la place du nom, sans logo */}
        <section aria-labelledby="brand-testimonials-title" className="pt-6 md:pt-10">
          <h2 id="brand-testimonials-title" className="mb-8 text-center font-landing text-3xl uppercase leading-tight md:mb-10 md:text-4xl">
            {brands.title}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6">
            {brands.items.map(([brand, quote, kind], i) =>
              kind === "case" ? (
                <article key={brand} className={`flex flex-col rounded-2xl p-6 md:p-8 ${brandTints[i % brandTints.length]}`}>
                  <span className="mb-3 self-start rounded-full bg-landing-black px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                    {brands.caseTag}
                  </span>
                  <p className="text-base leading-snug text-landing-black md:text-lg">{quote}</p>
                  <p className="mt-auto pt-5 font-bold text-landing-black">{brand}</p>
                </article>
              ) : (
                <figure key={brand} className={`flex flex-col rounded-2xl p-6 md:p-8 ${brandTints[i % brandTints.length]}`}>
                  <blockquote className="text-base leading-snug text-landing-black md:text-lg">« {quote} »</blockquote>
                  <figcaption className="mt-auto pt-5 font-bold text-landing-black">{brand}</figcaption>
                </figure>
              ),
            )}
          </div>
        </section>
      </main>

      {/* [Page /partners] CTA final : pas de formulaire, uniquement le BTN mailto — même fond que la homepage, bords hauts arrondis */}
      <section className="rounded-t-3xl bg-landing-mist text-landing-ink md:rounded-t-[2.5rem]">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center md:px-10 md:py-24">
          <h2 className="font-landing text-3xl uppercase leading-tight md:text-4xl">{copy.ctaTitle}</h2>
          <p className="mx-auto mt-4 max-w-xl text-landing-ink/70 md:text-lg">{copy.ctaSubtitle}</p>
          <a
            href={partnerMailto}
            className="mt-8 inline-flex min-w-64 max-w-full items-center justify-center gap-2.5 rounded-2xl bg-landing-black/85 px-12 py-4 text-left text-white shadow-[0_4px_0_rgba(0,0,0,0.35)] transition-colors hover:bg-landing-black/70 border border-white/20"
          >
            <span className="text-base font-semibold">{copy.ctaButton}</span>
          </a>
        </div>
      </section>
      </div>
    </>
  );
};

export default PartnersPage;
