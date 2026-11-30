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
        subtitle: "Avec 50 % de taux d'ouverture",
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
        subtitle: "50 % de tasa de apertura",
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
        subtitle: "Newsletter mensal — 50 % de taxa de abertura",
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
        subtitle: "Monatlicher Newsletter — 50 % Öffnungsrate",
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
        subtitle: "Newsletter mensile — 50 % di tasso di apertura",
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
        subtitle: "50% open rate",
        description: "A loyal and attentive audience, reached directly in their inbox every month.",
      },
    ],
    ctaTitle: "Ready for take-off?",
    ctaSubtitle: "Write to us and let's build a tailor-made collaboration together.",
    ctaButton: "Write to us",
  },
} as const;

type PartnersLang = keyof typeof partnersCopy;

// [Page /partners] Témoignages BtoB : marques anonymisées (pas de logo), textes localisés
const brandTints = ["bg-landing-blush", "bg-landing-butter", "bg-landing-mint-soft", "bg-landing-sky-soft", "bg-landing-lilac"];
const brandTestimonials = {
  fr: {
    title: "Ils ont embarqué avec nous",
    items: [
      ["Marque de bagagerie", "Notre format natif dans l'appli a touché des voyageurs au moment exact où ils pensent à leurs valises."],
      ["Marque d'hôtellerie", "Une audience qualifiée, déjà en voyage : nos réservations depuis Noustep ont dépassé nos attentes."],
      ["Marque de Taxis", "Être visible à l'arrivée des vols, c'est exactement là que nos clients ont besoin de nous."],
      ["Marque d'eSIM", "La newsletter et les vidéos Instagram ont généré un vrai pic d'activations avant les départs."],
      ["Marque d'accessoire de voyage", "Une équipe réactive et des formats qui s'intègrent naturellement à l'expérience des voyageurs."],
    ],
  },
  en: {
    title: "They came on board with us",
    items: [
      ["Luggage brand", "Our native in-app format reached travellers at the exact moment they think about their bags."],
      ["Hospitality brand", "A qualified audience already on the move: bookings from Noustep exceeded our expectations."],
      ["Taxi brand", "Being visible when flights land is exactly where our customers need us."],
      ["eSIM brand", "The newsletter and Instagram videos drove a real spike in activations before departures."],
      ["Travel accessories brand", "A responsive team and formats that fit naturally into the traveller experience."],
    ],
  },
  es: {
    title: "Embarcaron con nosotros",
    items: [
      ["Marca de equipaje", "Nuestro formato nativo en la app llegó a los viajeros justo cuando piensan en sus maletas."],
      ["Marca hotelera", "Una audiencia cualificada y ya de viaje: las reservas desde Noustep superaron nuestras expectativas."],
      ["Marca de taxis", "Ser visibles a la llegada de los vuelos es justo donde nuestros clientes nos necesitan."],
      ["Marca de eSIM", "La newsletter y los vídeos de Instagram generaron un verdadero pico de activaciones antes de las salidas."],
      ["Marca de accesorios de viaje", "Un equipo ágil y formatos que se integran de forma natural en la experiencia del viajero."],
    ],
  },
  pt: {
    title: "Embarcaram connosco",
    items: [
      ["Marca de bagagem", "O nosso formato nativo na app chegou aos viajantes no momento exato em que pensam nas malas."],
      ["Marca de hotelaria", "Um público qualificado e já em viagem: as reservas vindas da Noustep superaram as expectativas."],
      ["Marca de táxis", "Estar visível na chegada dos voos é exatamente onde os nossos clientes precisam de nós."],
      ["Marca de eSIM", "A newsletter e os vídeos do Instagram geraram um verdadeiro pico de ativações antes das partidas."],
      ["Marca de acessórios de viagem", "Uma equipa reativa e formatos que se integram naturalmente na experiência dos viajantes."],
    ],
  },
  de: {
    title: "Sie sind mit uns an Bord gegangen",
    items: [
      ["Gepäckmarke", "Unser natives In-App-Format erreichte Reisende genau dann, wenn sie an ihr Gepäck denken."],
      ["Hotelmarke", "Eine qualifizierte Zielgruppe, schon unterwegs: Die Buchungen über Noustep übertrafen unsere Erwartungen."],
      ["Taximarke", "Bei der Landung sichtbar zu sein ist genau dort, wo unsere Kunden uns brauchen."],
      ["eSIM-Marke", "Newsletter und Instagram-Videos sorgten vor den Abflügen für einen echten Aktivierungsschub."],
      ["Marke für Reisezubehör", "Ein reaktionsschnelles Team und Formate, die sich natürlich ins Reiseerlebnis einfügen."],
    ],
  },
  it: {
    title: "Sono saliti a bordo con noi",
    items: [
      ["Marchio di valigeria", "Il nostro formato nativo nell'app ha raggiunto i viaggiatori proprio quando pensano alle valigie."],
      ["Marchio alberghiero", "Un pubblico qualificato e già in viaggio: le prenotazioni da Noustep hanno superato le aspettative."],
      ["Marchio di taxi", "Essere visibili all'arrivo dei voli è esattamente dove i nostri clienti hanno bisogno di noi."],
      ["Marchio di eSIM", "La newsletter e i video Instagram hanno generato un vero picco di attivazioni prima delle partenze."],
      ["Marchio di accessori da viaggio", "Un team reattivo e formati che si integrano in modo naturale nell'esperienza dei viaggiatori."],
    ],
  },
};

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
            {brands.items.map(([brand, quote], i) => (
              <figure key={brand} className={`flex flex-col rounded-2xl p-6 md:p-8 ${brandTints[i % brandTints.length]}`}>
                <blockquote className="text-base leading-snug text-landing-black md:text-lg">« {quote} »</blockquote>
                <figcaption className="mt-auto pt-5 font-bold text-landing-black">{brand}</figcaption>
              </figure>
            ))}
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
