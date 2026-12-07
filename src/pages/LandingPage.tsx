import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import noustepLogo from "@/assets/noustep-logo.svg";
import topbarStar from "@/assets/topbar-star.png.asset.json";
import landingAlertesV3En from "@/assets/landing-alertes-v4-en.png.asset.json";
import landingAlertesV3Fr from "@/assets/landing-alertes-v4-fr.png.asset.json";
import landingParcoursV3En from "@/assets/landing-parcours-v4-en.png.asset.json";
import landingParcoursV3Fr from "@/assets/landing-parcours-v4-fr.png.asset.json";
import landingQuestionsV3En from "@/assets/landing-questions-v4-en.png.asset.json";
import landingQuestionsV3Fr from "@/assets/landing-questions-v4-fr.png.asset.json";
import landingDesign2 from "@/assets/landing-design-2.png";
import landingDesign2En from "@/assets/landing-design-2-en.png";
import landingDesign3 from "@/assets/landing-design-3.png";
import landingDesign3En from "@/assets/landing-design-3-en.png";
import aeroportHero from "@/assets/hero-aeroport-v5.jpg.asset.json";
import instagramFooter from "@/assets/instagram-footer.png.asset.json";
import linkedinFooter from "@/assets/linkedin.png.asset.json";
import communauteVideo1 from "@/assets/communaute-video-1.mp4.asset.json";
import communauteVideo2 from "@/assets/communaute-video-2.mp4.asset.json";
import communauteVideo3 from "@/assets/communaute-video-3.mp4.asset.json";
import temoignageAnticiper from "@/assets/temoignage-anticiper.png.asset.json";
import temoignageFacilite from "@/assets/temoignage-facilite.jpeg.asset.json";
import temoignageStress from "@/assets/temoignage-stress.jpeg.asset.json";
import temoignageFiabilite from "@/assets/temoignage-fiabilite.jpeg.asset.json";
import temoignageInnovant from "@/assets/temoignage-innovant.jpeg.asset.json";
import partenaireFrenchTech from "@/assets/partenaire-french-tech.svg.asset.json";
import partenaireBpifrance from "@/assets/logo-bpifrance-v2.webp.asset.json";
import partenaireParisJeTaime from "@/assets/partenaire-paris-je-taime.svg.asset.json";
import partenaireStationF from "@/assets/partenaire-station-f.svg.asset.json";
import partenaireParisAndCo from "@/assets/partenaire-paris-and-co.svg.asset.json";
import voyageursAeroport from "@/assets/partenaires-voyageurs-v2.jpg.asset.json";
// [QR stores] Images de code QR ouvertes au clic sur les boutons stores (ordinateur uniquement)
import qrIphone from "@/assets/noustep-telecharger-iphone.png.asset.json";
import qrAndroid from "@/assets/noustep-telecharger-android.png.asset.json";
// [QR stores] Version anglaise, affichée dans toutes les langues sauf le français
import qrIphoneEn from "@/assets/noustep-download-iphone-en.png.asset.json";
import qrAndroidEn from "@/assets/noustep-download-android-en.png.asset.json";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { LanguageToggleButton } from "@/components/LanguageToggleButton";
import { Button } from "@/components/ui/button";

const newsletterUrl =
  "https://09c2728a.sibforms.com/serve/MUIFAHfAJb2KmfOz7qR4FhbgnwnS-D0eA7CN2h0d_iWyzrMoCJecyiswxwWstfYAQRQoRB3ZvlbzR_kls5Qv1N1VhhoYk7Q423jQpjVOKuSQDl1EmNlolMaiN8iZXpIUXaj-m3f3CRQz2ga3XXs83PJVwz2NQRkQG0DxPfFZN73WFJcwoZcw0bMvef53or3PSsgmE2AZh_4MQ57beA==";

const STAR_PATH =
  "M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z";

const storeRatingCopy: Record<string, string> = {
  fr: "4,7 sur les stores",
  en: "4.7 on the stores",
  es: "4,7 en las tiendas",
  pt: "4,7 nas lojas",
  de: "4,7 in den Stores",
  it: "4,7 sugli store",
};

const StoreRating = ({ label }: { label: string }) => (
  <div className="flex items-center justify-center gap-2 md:gap-3" role="img" aria-label={label}>
    <svg
      viewBox="0 0 124 24"
      className="h-[18px] w-[93px] shrink-0 md:h-6 md:w-[124px]"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="noustep-star-partial">
          <stop offset="80%" style={{ stopColor: "hsl(var(--landing-gold))" }} />
          <stop offset="80%" style={{ stopColor: "hsl(var(--landing-ink))", stopOpacity: 0.16 }} />
        </linearGradient>
      </defs>
      <path d={STAR_PATH} className="fill-landing-gold" />
      <path d={STAR_PATH} className="fill-landing-gold" transform="translate(25 0)" />
      <path d={STAR_PATH} className="fill-landing-gold" transform="translate(50 0)" />
      <path d={STAR_PATH} className="fill-landing-gold" transform="translate(75 0)" />
      <path d={STAR_PATH} fill="url(#noustep-star-partial)" transform="translate(100 0)" />
    </svg>
    <span className="font-landing font-semibold text-white text-sm leading-none md:text-lg">{label}</span>
  </div>
);

const faqItems = [
  {
    questionFr: "Les données de vols sont-elles à jour (retard, annulation, porte d'embarquement) ?",
    questionEn: "Is the flight information up to date (delays, cancellations, boarding gate)?",
    questionEs: "¿Están actualizados los datos de los vuelos (retrasos, cancelaciones, puerta de embarque)?",
    questionPt: "Os dados dos voos estão atualizados (atrasos, cancelamentos, porta de embarque)?",
    questionDe: "Sind die Flugdaten aktuell (Verspätung, Annullierung, Flugsteig)?",
    questionIt: "I dati relativi ai voli sono aggiornati (ritardi, cancellazioni, gate di imbarco)?",
    answerFr:
      "Tout à fait ! Avec Noustep, vous pouvez enregistrer votre vol jusqu’à 6 mois à l’avance et consulter des informations clés, comme le terminal de départ. Le jour du vol, votre porte d’embarquement s’affiche et vous êtes informé en temps réel de tout changement d’horaire, de porte ou d’une éventuelle annulation. Pratique pour voyager sereinement !",
    answerEn:
      "Absolutely! With Noustep, you can book your flight up to 6 months in advance and view key information, such as your departure terminal. On the day of your flight, your boarding gate will be displayed, and you’ll receive real-time updates on any schedule changes, gate changes, or potential cancellations. It’s a convenient way to travel with peace of mind!",
    answerEs:
      "¡Exacto! Con Noustep, puedes reservar tu vuelo con hasta 6 meses de antelación y consultar información clave, como la terminal de salida. El día del vuelo, se muestra tu puerta de embarque y se te informa en tiempo real de cualquier cambio de horario, de puerta o de una posible cancelación. ¡Muy práctico para viajar con tranquilidad!",
    answerPt:
      "Exatamente! Com o Noustep, pode reservar o seu voo com até 6 meses de antecedência e consultar informações essenciais, como o terminal de partida. No dia do voo, o seu portão de embarque é apresentado e é informado em tempo real sobre qualquer alteração de horário, de portão ou de uma eventual cancelamento. É muito prático para viajar com tranquilidade!",
    answerDe:
      "Ganz genau! Mit Noustep können Sie Ihren Flug bis zu 6 Monate im Voraus buchen und wichtige Informationen wie das Abflugterminal einsehen. Am Tag des Fluges wird Ihr Abfluggate angezeigt, und Sie werden in Echtzeit über etwaige Änderungen des Flugplans, des Gates oder eine mögliche Annullierung informiert. Praktisch für eine entspannte Reise!",
    answerIt:
      "Esatto! Con Noustep puoi prenotare il tuo volo con fino a 6 mesi di anticipo e consultare informazioni fondamentali, come il terminal di partenza. Il giorno del volo, viene visualizzato il tuo gate di imbarco e ricevi notifiche in tempo reale su eventuali cambiamenti di orario, di gate o su una possibile cancellazione. Comodo per viaggiare in tutta tranquillità!",
  },
  {
    questionFr: "L'application est-elle gratuite ?",
    questionEn: "Is the app free?",
    questionEs: "¿La aplicación es gratuita?",
    questionPt: "A aplicação é gratuita?",
    questionDe: "Ist die App kostenlos?",
    questionIt: "L’app è gratuita?",
    answerFr:
      "Oui :) Vous pouvez profiter de Noustep gratuitement ! Téléchargez l’application, recherchez vos vols et échangez librement avec les autres voyageurs. Et si vous souhaitez aller plus loin, l’offre Premium vous donne accès à des fonctionnalités supplémentaires, notamment la possibilité de poser vos questions en privé à des agents d’escale et des hôtesses de l’air.",
    answerEn:
      "Yes :) You can use Noustep for free! Download the app, search for your flights, and chat freely with other travelers. And if you’d like to take it a step further, the Premium plan gives you access to additional features, including the ability to ask ground staff and flight attendants questions privately.",
    answerEs:
      "Sí :) ¡Puedes disfrutar de Noustep de forma gratuita! Descarga la aplicación, busca tus vuelos e interactúa libremente con otros viajeros. Y si quieres ir más allá, la oferta Premium te da acceso a funciones adicionales, como la posibilidad de plantear tus preguntas en privado a los agentes de escala y a las azafatas.",
    answerPt:
      "Sim :) Pode usufruir do Noustep gratuitamente! Descarregue a aplicação, pesquise os seus voos e interaja livremente com outros viajantes. E se quiser ir mais além, a oferta Premium dá-lhe acesso a funcionalidades adicionais, nomeadamente a possibilidade de fazer perguntas em privado a agentes de escala e comissárias de bordo.",
    answerDe:
      "Ja :) Sie können Noustep kostenlos nutzen! Laden Sie die App herunter, suchen Sie nach Ihren Flügen und tauschen Sie sich ungezwungen mit anderen Reisenden aus. Und wenn Sie noch mehr wollen, erhalten Sie mit dem Premium-Angebot Zugang zu zusätzlichen Funktionen, darunter die Möglichkeit, Ihre Fragen privat an Bodenpersonal und Flugbegleiter zu stellen.",
    answerIt:
      "Sì :) Puoi utilizzare Noustep gratuitamente! Scarica l’app, cerca i tuoi voli e interagisci liberamente con gli altri viaggiatori. E se desideri andare oltre, l’offerta Premium ti dà accesso a funzionalità aggiuntive, tra cui la possibilità di porre domande in privato agli addetti ai servizi di terra e alle assistenti di volo.",
  },
  {
    questionFr: "Dans quels aéroports Noustep est-il disponible ?",
    questionEn: "In which airports is Noustep available?",
    questionEs: "¿En qué aeropuertos está disponible Noustep?",
    questionPt: "Em que aeroportos está disponível o Noustep?",
    questionDe: "Auf welchen Flughäfen ist Noustep erhältlich?",
    questionIt: "In quali aeroporti è disponibile Noustep?",
    answerFr:
      "Noustep est disponible dans plus de 7000 aéroports à travers le monde. La liste des aéroports s'enrichit continuellement.",
    answerEn:
      "Noustep is available in more than 7,000 airports worldwide. The list of airports is continuously growing.",
    answerEs:
      "Noustep está disponible en más de 7000 aeropuertos en todo el mundo. La lista de aeropuertos crece continuamente.",
    answerPt:
      "O Noustep está disponível em mais de 7000 aeroportos em todo o mundo. A lista de aeroportos está a aumentar continuamente.",
    answerDe:
      "Noustep ist in mehr als 7.000 Flughäfen weltweit verfügbar. Die Liste der Flughäfen wird ständig erweitert.",
    answerIt:
      "Noustep è disponibile in più di 7000 aeroporti in tutto il mondo. L’elenco degli aeroporti è in continua crescita.",
  },
];

const pickFaqQuestion = (item: (typeof faqItems)[number], language: string) =>
  language === "fr"
    ? item.questionFr
    : language === "es"
      ? item.questionEs
      : language === "pt"
        ? item.questionPt
        : language === "de"
          ? item.questionDe
          : language === "it"
            ? item.questionIt
            : item.questionEn;

const pickFaqAnswer = (item: (typeof faqItems)[number], language: string) =>
  language === "fr"
    ? item.answerFr
    : language === "es"
      ? item.answerEs
      : language === "pt"
        ? item.answerPt
        : language === "de"
          ? item.answerDe
          : language === "it"
            ? item.answerIt
            : item.answerEn;

const communityTitle = (language: string) =>
  language === "fr"
    ? "Rejoindre la communauté"
    : language === "es"
      ? "Únete a la comunidad"
      : language === "pt"
        ? "Junte-se à comunidade"
        : language === "de"
          ? "Tritt der Community bei"
          : language === "it"
            ? "Unisciti alla community"
            : "Join the community";

const communityItems = [
  {
    captionFr: "Une communauté active et bienveillante",
    captionEn: "An active and supportive community",
    captionEs: "Una comunidad activa y solidaria",
    captionPt: "Uma comunidade ativa e solidária",
    captionDe: "Eine aktive und hilfsbereite Community",
    captionIt: "Una community attiva e solidale",
  },
  {
    captionFr: "Des voyageurs des 4 coins du monde",
    captionEn: "Travelers from all four corners of the world",
    captionEs: "Viajeros de los cuatro rincones del mundo",
    captionPt: "Viajantes dos quatro cantos do mundo",
    captionDe: "Reisende aus allen vier Ecken der Welt",
    captionIt: "Viaggiatori da tutti gli angoli del mondo",
  },
  {
    captionFr: "Une passion commune pour le voyage",
    captionEn: "A shared passion for travel",
    captionEs: "Una pasión compartida por los viajes",
    captionPt: "Dicas e experiências de mais de 7000 aeroportos no mundo",
    captionDe: "Eine gemeinsame Leidenschaft für das Reisen",
    captionIt: "Una passione comune per i viaggi",
  },
];

const pickCommunityCaption = (item: (typeof communityItems)[number], language: string) =>
  language === "fr"
    ? item.captionFr
    : language === "es"
      ? item.captionEs
      : language === "pt"
        ? item.captionPt
        : language === "de"
          ? item.captionDe
          : language === "it"
            ? item.captionIt
            : item.captionEn;

const communityTestimonials = [
  {
    image: temoignageAnticiper.url,
    author: "Karim",
    store: "ios" as "ios" | "android",
    rating: 4,
    themeFr: "Anticiper son parcours des mois avant !",
    quoteFr: "Très bonne découverte qui permet de s’organiser et d’anticiper et d’être informé sur notre voyage",
    themeEn: "Anticipate your route months in advance!",
    quoteEn: "A great find that helps you get organized, plan ahead and stay informed about your trip",
    themeEs: "¡Prepara tu recorrido con meses de antelación!",
    quoteEs: "Un gran descubrimiento que permite organizarse, anticiparse e estar informado sobre el viaje",
    themePt: "Antecipar o seu trajeto com meses de antecedência!",
    quotePt: "Uma ótima descoberta que permite organizar-se, antecipar e estar informado sobre a viagem",
    themeDe: "Den Weg schon Monate im Voraus planen!",
    quoteDe:
      "Eine tolle Entdeckung, die hilft, sich zu organisieren, vorauszuplanen und über die Reise informiert zu bleiben",
    themeIt: "Anticipa il tuo percorso con mesi di anticipo!",
    quoteIt: "Un'ottima scoperta che aiuta a organizzarsi, anticipare e restare informati sul viaggio",
  },
  {
    image: temoignageStress.url,
    author: "Julie",
    store: "ios" as "ios" | "android",
    rating: 5,
    themeFr: "Réduction du stress",
    quoteFr:
      "Application superbe, cela nous évite tout stress et cela permet de ne pas courir dans tous les sens pour rien. Merci.",
    themeEn: "Stress reduction",
    quoteEn:
      "Wonderful app, it saves us all the stress and stops us from running around in every direction for nothing. Thank you.",
    themeEs: "Reducción del estrés",
    quoteEs: "Aplicación estupenda, nos evita todo el estrés y evita correr en todas direcciones para nada. Gracias.",
    themePt: "Redução do stress",
    quotePt: "Aplicação excelente, evita-nos todo o stress e permite não correr em todas as direções à toa. Obrigado.",
    themeDe: "Weniger Stress",
    quoteDe: "Super App, sie erspart uns allen Stress und man muss nicht umsonst in alle Richtungen rennen. Danke.",
    themeIt: "Riduzione dello stress",
    quoteIt: "App splendida, ci evita ogni stress e non ci fa correre in ogni direzione per niente. Grazie.",
  },
  {
    image: temoignageFacilite.url,
    author: "Sarah",
    store: "android" as "ios" | "android",
    rating: 4,
    themeFr: "Facilité d'utilisation",
    quoteFr:
      "Application simple, claire et pratique. Les informations sur le vol sont faciles à comprendre et l’heure d’arrivée conseillée à l’aéroport est très utile.",
    themeEn: "Ease of use",
    quoteEn:
      "Simple, clear and practical app. Flight information is easy to understand and the recommended airport arrival time is very useful.",
    themeEs: "Facilidad de uso",
    quoteEs:
      "Aplicación sencilla, clara y práctica. La información del vuelo es fácil de entender y la hora de llegada recomendada al aeropuerto es muy útil.",
    themePt: "Facilidade de utilização",
    quotePt:
      "Aplicação simples, clara e prática. As informações sobre o voo são fáceis de compreender e a hora de chegada recomendada ao aeroporto é muito útil.",
    themeDe: "Einfache Bedienung",
    quoteDe:
      "Einfache, übersichtliche und praktische App. Die Fluginformationen sind leicht zu verstehen und die empfohlene Ankunftszeit am Flughafen ist sehr nützlich.",
    themeIt: "Facilità d'uso",
    quoteIt:
      "App semplice, chiara e pratica. Le informazioni sul volo sono facili da capire e l'orario di arrivo consigliato in aeroporto è molto utile.",
  },
  {
    image: temoignageFiabilite.url,
    author: "Amina",
    store: "android" as "ios" | "android",
    rating: 5,
    themeFr: "Fiabilité des informations",
    quoteFr:
      "Superbes indications très précises et en temps réel. Application qui nous a aidé lors d'un changement de porte d'embarquement",
    themeEn: "Reliable information",
    quoteEn: "Superb, very precise real-time guidance. The app helped us when our boarding gate changed",
    themeEs: "Fiabilidad de la información",
    quoteEs:
      "Indicaciones magníficas, muy precisas y en tiempo real. La app nos ayudó durante un cambio de puerta de embarque",
    themePt: "Fiabilidade das informações",
    quotePt:
      "Indicações excelentes, muito precisas e em tempo real. A aplicação ajudou-nos numa mudança de porta de embarque",
    themeDe: "Zuverlässige Informationen",
    quoteDe:
      "Hervorragende, sehr präzise Hinweise in Echtzeit. Die App hat uns bei einem Wechsel des Einstiegstors geholfen",
    themeIt: "Affidabilità delle informazioni",
    quoteIt:
      "Indicazioni eccezionali, molto precise e in tempo reale. L'app ci ha aiutati durante un cambio di porta d'imbarco",
  },
  {
    image: temoignageInnovant.url,
    author: "Thomas",
    store: "ios" as "ios" | "android",
    rating: 5,
    themeFr: "Innovant",
    quoteFr:
      "Je trouve ça super, je ne comprends pas comment ça se fait que je n’ai pas connu cette application avant des années !",
    themeEn: "Innovative",
    quoteEn: "I think it's great — I can't believe I didn't know about this app years ago!",
    themeEs: "Innovadora",
    quoteEs: "Me parece genial, ¡no entiendo cómo no conocí esta aplicación hace años!",
    themePt: "Inovadora",
    quotePt: "Acho fantástico, não percebo como não conheci esta aplicação há anos!",
    themeDe: "Innovativ",
    quoteDe: "Ich finde es super, ich verstehe nicht, wie ich diese App nicht schon vor Jahren kannte!",
    themeIt: "Innovativa",
    quoteIt: "La trovo fantastica, non capisco come non ho conosciuto questa app anni fa!",
  },
];

/* [Pastel testimonial backgrounds] one pastel card colour per testimonial,
   cycled by position so both halves of the marquee stay identical */
const testimonialTints = [
  "bg-landing-blush",
  "bg-landing-butter",
  "bg-landing-mint-soft",
  "bg-landing-sky-soft",
  "bg-landing-lilac",
];

const pickTestimonialTheme = (item: (typeof communityTestimonials)[number], language: string) =>
  language === "fr"
    ? item.themeFr
    : language === "es"
      ? item.themeEs
      : language === "pt"
        ? item.themePt
        : language === "de"
          ? item.themeDe
          : language === "it"
            ? item.themeIt
            : item.themeEn;

const pickTestimonialQuote = (item: (typeof communityTestimonials)[number], language: string) =>
  language === "fr"
    ? item.quoteFr
    : language === "es"
      ? item.quoteEs
      : language === "pt"
        ? item.quotePt
        : language === "de"
          ? item.quoteDe
          : language === "it"
            ? item.quoteIt
            : item.quoteEn;

const LandingPage = () => {
  const { language } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [topbarScrolled, setTopbarScrolled] = useState(false);

  // [Topbar] Le fond de la barre du haut apparaît quand la phrase
  // « Le Waze de l'aéroport » arrive sous la barre en scrollant.
  const headerRef = useRef<HTMLElement>(null);
  const heroSloganRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const slogan = heroSloganRef.current;
      const header = headerRef.current;
      if (!slogan || !header) return setTopbarScrolled(window.scrollY > 8);
      setTopbarScrolled(slogan.getBoundingClientRect().top <= header.offsetHeight);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // ============================================================
  // [Zoom photo section 1] — début
  // Au scroll, la photo de l'aéroport zoome progressivement,
  // comme si l'on avançait dans le terminal. Le style est appliqué
  // directement sur l'image (sans re-render) via requestAnimationFrame.
  // ============================================================
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroImageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const HERO_MAX_ZOOM = 0.8; // +80 % d'agrandissement quand la section 1 sort de l'écran (zoom renforcé)
    let frame = 0;
    const apply = () => {
      frame = 0;
      const section = heroSectionRef.current;
      const image = heroImageRef.current;
      if (!section || !image) return;
      if (media.matches) {
        image.style.transform = "";
        return;
      }
      // Progression 0 (haut de page) → 1 (section 1 entièrement remontée)
      const height = section.offsetHeight || window.innerHeight;
      const progress = Math.min(1, Math.max(0, window.scrollY / height));
      image.style.transform = `scale(${1 + progress * HERO_MAX_ZOOM})`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    media.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      media.removeEventListener("change", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  // [Zoom photo section 1] — fin
  // ============================================================

  // ============================================================
  // [Sticky Scroll section 2] — début
  // Sur ordi, la section 2 est épinglée pendant que le scroll fait
  // défiler ses 3 images/textes. Équivalent web d'une interpolation
  // de scroll (Animated/Reanimated sont réservés à React Native).
  // ============================================================
  const stickyTrackRef = useRef<HTMLDivElement>(null);
  // Progression du scroll dans la piste épinglée : 0 (début) → 1 (fin, libération)
  const [stickyProgress, setStickyProgress] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  // [Section 2 — un seul bloc] On n'affiche qu'une seule mise en page (mobile OU ordi)
  // pour que les 3 fonctionnalités n'existent qu'une fois dans la page.
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  // [Sticky Scroll mobile] Écran trop bas (téléphone à l'horizontale) : l'effet serait illisible,
  // on garde alors la mise en page empilée.
  const [isShortScreen, setIsShortScreen] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-height: 560px)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-height: 560px)");
    const onChange = () => setIsShortScreen(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // [QR stores] Sur ordinateur, un clic sur un bouton store ouvre l'image de code QR correspondante
  const [qrStore, setQrStore] = useState<"ios" | "android" | null>(null);
  useEffect(() => {
    if (!qrStore) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQrStore(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [qrStore]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduceMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);

    let frame = 0;
    const measure = () => {
      frame = 0;
      const track = stickyTrackRef.current;
      if (!track || track.offsetHeight === 0) return; // piste masquée (mobile)
      const rect = track.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      const next = Math.min(1, Math.max(0, -rect.top / scrollable));
      setStickyProgress((prev) => (Math.abs(prev - next) < 0.001 ? prev : next));
    };
    // Throttle via requestAnimationFrame : une mesure par image affichée
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      media.removeEventListener("change", syncMotion);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Part de la progression consacrée au fondu entre deux étapes (le reste = maintien à l'écran)
  const STICKY_TRANSITION = 0.35;
  // Visibilité d'une étape (0 → 1) interpolée à partir de la progression du scroll
  const slideVisibility = (index: number, count = 3) => {
    const position = stickyProgress * count; // 0 → 3
    const enter = index === 0 ? 1 : Math.min(1, Math.max(0, (position - index) / STICKY_TRANSITION));
    const exit = index === count - 1 ? 0 : Math.min(1, Math.max(0, (position - index - 1) / STICKY_TRANSITION));
    return enter * (1 - exit);
  };
  // [Sticky Scroll section 2 — Manège vertical] Décalage continu de la pellicule (0 → 2),
  // calé sur le changement de texte : l'image i monte hors du cadre pendant que l'image i+1 arrive par le bas.
  // [Manège vertical v2] La pellicule défile dès le début du scroll de la section, de façon linéaire (0 → 2).
  const filmOffset = Math.min(2, Math.max(0, stickyProgress * 2));
  // [Sticky Scroll section 2] — fin de la logique
  // ============================================================

  // [Sticky Scroll section 2] Contenus (textes inchangés) partagés par les versions mobile et ordi
  const appSectionTitle =
    language === "fr"
      ? "Noustep, là où chaque aéroport semble local"
      : language === "en"
        ? "Noustep, where every airport feels local"
        : language === "es"
          ? "Noustep, donde cada aeropuerto parece local"
          : language === "pt"
            ? "Noustep, onde cada aeroporto parece local"
            : language === "de"
              ? "Noustep, wo jeder Flughafen sich lokal anfühlt"
              : language === "it"
                ? "Noustep, dove ogni aeroporto sembra locale"
                : "Noustep, where every airport feels local";

  const appSlides = [
    {
      key: "parcours",
      // [Titres section 2] Titre en capitales au-dessus de la phrase, localisé pour chaque langue
      title:
        language === "fr"
          ? "Déroulé personnalisé"
          : language === "es"
            ? "Recorrido personalizado"
            : language === "pt"
              ? "Percurso personalizado"
              : language === "de"
                ? "Personalisierter Ablauf"
                : language === "it"
                  ? "Percorso personalizzato"
                  : "Personalized journey",
      caption:
        language === "fr"
          ? "Connaître le temps et étapes du parcours, basées sur les données officielles"
          : language === "es"
            ? "Conocer el tiempo y las etapas del recorrido, según los datos oficiales"
            : language === "pt"
              ? "Conhecer o tempo e as etapas do percurso, com base nos dados oficiais"
              : language === "de"
                ? "Die Zeitangaben und Etappen der Strecke kennen, basierend auf den offiziellen Daten"
                : language === "it"
                  ? "Conoscere i tempi e le tappe del percorso, sulla base dei dati ufficiali"
                  : "Know the time and stages of the route, based on official data",
      src: language === "fr" ? landingParcoursV3Fr.url : landingParcoursV3En.url,
      alt: language === "it" ? "App Noustep - Percorso" : "Noustep App - Journey View",
    },
    {
      key: "alertes",
      title:
        language === "fr"
          ? "Alertes communautaires"
          : language === "es"
            ? "Alertas comunitarias"
            : language === "pt"
              ? "Alertas da comunidade"
              : language === "de"
                ? "Community-Warnungen"
                : language === "it"
                  ? "Avvisi della comunità"
                  : "Community alerts",
      caption:
        language === "fr"
          ? "Anticiper les imprévus à l'aéroport (affluence, pannes, travaux) grâce aux signalements de la communauté"
          : language === "es"
            ? "Anticiparse a los imprevistos en el aeropuerto (afluencia, averías, obras) gracias a las notificaciones de la comunidad"
            : language === "pt"
              ? "Antecipar-se a imprevistos no aeroporto (afluência, avarias, obras) graças às notificações da comunidade"
              : language === "de"
                ? "Unvorhergesehene Ereignisse am Flughafen (hoher Andrang, Störungen, Bauarbeiten) dank der Benachrichtigungen der Community vorhersehen"
                : language === "it"
                  ? "Prevedere gli imprevisti in aeroporto (affluenza, guasti, lavori) grazie alle segnalazioni della comunità"
                  : "Plan ahead for the unexpected at the airport (crowds, breakdowns, engineering works) thanks to reports from the community",
      src: language === "fr" ? landingAlertesV3Fr.url : landingAlertesV3En.url,
      alt: language === "it" ? "App Noustep - Avvisi" : "Noustep App - Alerts View",
    },
    {
      key: "questions",
      title:
        language === "fr"
          ? "Entraide temps réel"
          : language === "es"
            ? "Ayuda mutua en tiempo real"
            : language === "pt"
              ? "Ajuda mútua em tempo real"
              : language === "de"
                ? "Gegenseitige Hilfe in Echtzeit"
                : language === "it"
                  ? "Mutuo aiuto in tempo reale"
                  : "Real-time mutual aid",
      caption:
        language === "fr"
          ? "Questions, réponses et conseils de voyageurs et d’experts (agents d’escale et hôtesses de l’air)"
          : language === "es"
            ? "Preguntas, respuestas y consejos de viajeros y expertos (agentes de escala y azafatas)"
            : language === "pt"
              ? "Perguntas, respostas e conselhos de viajantes e especialistas (agentes de escala e comissárias de bordo)"
              : language === "de"
                ? "Fragen, Antworten und Tipps von Reisenden und Experten (Bodenpersonal und Flugbegleiterinnen)"
                : language === "it"
                  ? "Domande, risposte e consigli di viaggiatori ed esperti (agenti di scalo e assistenti di volo)"
                  : "Questions, answers and tips from travelers and experts (ground agents and flight attendants)",
      src: language === "fr" ? landingQuestionsV3Fr.url : landingQuestionsV3En.url,
      alt: language === "it" ? "App Noustep - Domande" : "Noustep App - Question View",
    },
  ];

  const newsletterCopy = {
    fr: {
      headline: "Gardez une longueur d’avance",
      body: "Astuces concrètes dans une newsletter mensuelle gratuite. Écrite par nos experts (agents aéroports, hôtesses de l’air).",
      action: "S’inscrire à la Newsletter",
    },
    en: {
      headline: "Stay one step ahead",
      body: "Practical tips in a free monthly newsletter. Written by our experts (airport agents, flight attendants).",
      action: "Join the newsletter",
    },
    es: {
      headline: "Ve siempre un paso por delante",
      body: "Consejos prácticos en una newsletter mensual gratuita. Escrita por nuestros expertos (agentes de aeropuerto, azafatas).",
      action: "Suscríbete al boletín",
    },
    pt: {
      headline: "Esteja sempre um passo à frente",
      body: "Dicas práticas numa newsletter mensal gratuita. Escrita pelos nossos especialistas (agentes de aeroporto, comissárias de bordo).",
      action: "Subscrever a newsletter",
    },
    it: {
      headline: "Resta un passo avanti",
      body: "Consigli pratici in una newsletter mensile gratuita. Scritta dai nostri esperti (agenti aeroportuali, assistenti di volo).",
      action: "Iscriviti alla newsletter",
    },
    de: {
      headline: "Immer einen Schritt voraus",
      body: "Konkrete Tipps in einem kostenlosen monatlichen Newsletter. Geschrieben von unseren Experten (Flughafenmitarbeiter, Flugbegleiterinnen).",
      action: "Newsletter abonnieren",
    },
  }[language] ?? {
    headline: "Stay one step ahead.",
    body: "Practical tips in a free monthly newsletter. Written by our experts (airport agents, flight attendants).",
    action: "Join the newsletter",
  };

  // [Sticky Scroll section 2] overflow-x-clip au lieu de overflow-x-hidden : même rendu,
  // mais ne crée pas de conteneur de scroll, ce qui casserait position: sticky.
  return (
    <div className="landing-page min-h-screen overflow-x-clip bg-landing-paper text-landing-ink font-landing">
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 ${
          topbarScrolled ? "bg-black/15 backdrop-blur-sm" : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl grid grid-cols-[1fr_auto_1fr] h-16 md:h-20 items-center gap-2 px-5 md:px-10">
          <a
            href="#get-the-app"
            className="justify-self-start inline-flex items-center whitespace-nowrap rounded-full bg-landing-mint px-3 py-1.5 text-sm md:px-4 md:py-2 md:text-base font-semibold text-landing-black hover:bg-landing-mint/85"
          >
            {language === "fr"
              ? "Télécharger l'app"
              : language === "es"
                ? "Descargar la app"
                : language === "pt"
                  ? "Baixar o app"
                  : language === "de"
                    ? "App herunterladen"
                    : language === "it"
                      ? "Scarica l'app"
                      : "Get the app"}
          </a>

          <img src={noustepLogo} alt="Noustep" className="h-[26px] md:h-9 w-auto" />

          {/* [Topbar desktop] écart élargi entre « Partenaires » et le sélecteur de langue */}
          <div className="justify-self-end flex items-center gap-4 md:gap-10">
            <Button
              asChild
              variant="link"
              className="hidden h-auto p-0 font-landing font-semibold text-landing-paper hover:opacity-70 hover:no-underline md:inline-flex"
            >
              <Link to="/partners" className="inline-flex items-center gap-2">
                {/* [Topbar desktop] illustration étoile à gauche de « Partenaires » */}
                <img src={topbarStar.url} alt="" aria-hidden="true" className="h-5 w-5" />
                {language === "fr"
                  ? "Partenaires"
                  : language === "es"
                    ? "Socios"
                    : language === "pt"
                      ? "Parceiros"
                      : language === "de" || language === "it"
                        ? "Partner"
                        : "Partners"}
              </Link>
            </Button>
            <LanguageToggleButton
              variant="light"
              hideLabelOnMobile
              className="font-landing font-semibold text-landing-paper hover:opacity-70 hover:text-landing-paper"
            />
          </div>
        </div>
      </header>

      <main>
        <section
          ref={heroSectionRef}
          className="relative min-h-svh flex items-center overflow-hidden bg-white pt-20 md:pt-24"
        >
          {/* [Zoom photo section 1] ref + origine du zoom centrée sur les voyageurs */}
          <img
            ref={heroImageRef}
            src={aeroportHero.url}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[78%_58%] origin-[78%_58%] will-change-transform"
          />
          <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="flex flex-col items-center gap-8 pt-2 md:pt-4">
              <div className="flex flex-col items-center text-center">
                {/* [SEO] Le slogan visible devient le H1 (décrit le service) ; la marque reste en texte masqué */}
                <span className="sr-only">Noustep</span>
                <h1
                  ref={heroSloganRef}
                  className="font-baloo-landing font-bold text-white text-3xl md:text-6xl leading-tight text-center"
                >
                  {language === "fr"
                    ? "Le Waze de l’aéroport"
                    : language === "es"
                      ? "El Waze de los aeropuertos"
                      : language === "pt"
                        ? "O Waze para aeroportos"
                        : language === "de"
                          ? "Das Waze für Flughäfen"
                          : language === "it"
                            ? "Il Waze dell’aeroporto"
                            : "The Waze for airports"}
                </h1>
                <p className="mt-2 md:mt-4 font-baloo-landing font-bold text-white text-[1.35rem] md:text-[1.65rem] max-w-xs md:max-w-xl leading-[1.05] text-center self-center">
                  {language === "fr" ? (
                    <>
                      Maîtrisez votre parcours
                      <br />
                      50000 voyageurs à vos côtés
                    </>
                  ) : language === "es" ? (
                    <>
                      Domina tu recorrido.
                      <br />
                      50000 viajeros a tu lado
                    </>
                  ) : language === "pt" ? (
                    <>
                      domina o teu percurso.
                      <br />
                      50000 viajantes ao teu lado
                    </>
                  ) : language === "de" ? (
                    <>
                      meistere deinen Weg.
                      <br />
                      50000 Reisende an deiner Seite
                    </>
                  ) : (
                    <>
                      {language === "it" ? "Padroneggia il tuo percorso" : "Master your journey"}
                      <br />
                      {language === "it" ? "50000 viaggiatori al tuo fianco" : "50,000 travelers by your side"}
                    </>
                  )}
                </p>
              </div>
              {/* Mobile : boutons avant l'image — Desktop : colonne de droite, App Store puis Google Play */}
              <div id="get-the-app" className="flex flex-col items-center gap-3 md:gap-4 pb-16 md:pb-24 scroll-mt-24">
                {/* Note stores */}
                <StoreRating label={storeRatingCopy[language] ?? storeRatingCopy.en} />

                <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4">
                  {/* App Store Button */}
                  <a
                    href={
                      language === "fr"
                        ? "https://apps.apple.com/fr/app/noustep/id6757780767"
                        : language === "es"
                          ? "https://apps.apple.com/es/app/noustep/id6757780767"
                          : language === "pt"
                            ? "https://apps.apple.com/pt/app/noustep/id6757780767"
                            : language === "de"
                              ? "https://apps.apple.com/de/app/noustep/id6757780767"
                              : language === "it"
                                ? "https://apps.apple.com/it/app/noustep/id6757780767"
                                : "https://apps.apple.com/fr/app/noustep/id6757780767?l=en-GB"
                    }
                    // [QR stores] Sur ordinateur, le clic ouvre le code QR iPhone au lieu du store
                    onClick={(e) => {
                      if (isDesktop) {
                        e.preventDefault();
                        setQrStore("ios");
                      }
                    }}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 bg-landing-black/60 text-white hover:bg-landing-black/45 rounded-2xl px-6 py-2.5 md:px-6 md:py-3 transition-colors min-w-[240px] md:min-w-0 shadow-[0_4px_0_rgba(0,0,0,0.35)]"
                  >
                    <svg className="w-6 h-6 md:w-7 md:h-7" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    </svg>
                    <div className="text-left">
                      <div className="text-xs uppercase opacity-75">
                        {language === "fr"
                          ? "Télécharger sur"
                          : language === "es"
                            ? "Descargar en"
                            : language === "pt"
                              ? "Descarregar em"
                              : language === "de"
                                ? "Laden im"
                                : language === "it"
                                  ? "Scarica su"
                                  : "Download on"}
                      </div>
                      <div className="text-lg md:text-xl font-bold">App Store</div>
                    </div>
                  </a>

                  {/* Google Play Button */}
                  <a
                    href={
                      language === "fr"
                        ? "https://play.google.com/store/apps/details?id=com.noustep.noustep&hl=fr"
                        : language === "es"
                          ? "https://play.google.com/store/apps/details?id=com.noustep.noustep&hl=es"
                          : language === "pt"
                            ? "https://play.google.com/store/apps/details?id=com.noustep.noustep&hl=pt"
                            : language === "de"
                              ? "https://play.google.com/store/apps/details?id=com.noustep.noustep&hl=de"
                              : language === "it"
                                ? "https://play.google.com/store/apps/details?id=com.noustep.noustep&hl=it"
                                : "https://play.google.com/store/apps/details?id=com.noustep.noustep&hl=en"
                    }
                    // [QR stores] Sur ordinateur, le clic ouvre le code QR Android au lieu du store
                    onClick={(e) => {
                      if (isDesktop) {
                        e.preventDefault();
                        setQrStore("android");
                      }
                    }}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 bg-landing-black/60 text-white hover:bg-landing-black/45 rounded-2xl px-6 py-2.5 md:px-6 md:py-3 transition-colors min-w-[240px] md:min-w-0 shadow-[0_4px_0_rgba(0,0,0,0.35)]"
                  >
                    <svg className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24">
                      <path
                        fill="#EA4335"
                        d="M3.609 1.814L13.5 12 3.609 22.186a2.372 2.372 0 01-.609-1.523V3.337c0-.559.227-1.106.609-1.523z"
                      />
                      <path fill="#FBBC04" d="M16.5 15l-3-3 3-3 4.227 2.444c.787.455.787 1.657 0 2.112L16.5 15z" />
                      <path fill="#4285F4" d="M3.609 1.814L13.5 12l3-3-8.891-8.5a1.86 1.86 0 00-4 1.314z" />
                      <path fill="#34A853" d="M13.5 12l-9.891 10.186A1.86 1.86 0 007.609 23.5L16.5 15l-3-3z" />
                    </svg>
                    <div className="text-left">
                      <div className="text-xs uppercase opacity-75">
                        {language === "fr"
                          ? "Disponible sur"
                          : language === "es"
                            ? "Disponible en"
                            : language === "pt"
                              ? "Disponível em"
                              : language === "de"
                                ? "Erhältlich bei"
                                : language === "it"
                                  ? "Disponibile su"
                                  : "Get it on"}
                      </div>
                      <div className="text-lg md:text-xl font-bold">Google Play</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* [Sticky Scroll section 2] overflow-clip au lieu de overflow-hidden pour permettre l'épinglage */}
        <div className="relative z-10 -mt-6 overflow-clip pb-6 md:-mt-10 md:pb-10">
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-landing-paper" aria-hidden="true" />
          <section
            className="relative rounded-3xl md:rounded-[2.5rem] bg-landing-mist pt-8 pb-16 md:pt-0 md:pb-24"
            aria-label={language === "it" ? "Applicazione Noustep" : "Noustep application"}
          >
            {/* [Sticky Scroll mobile] Version mobile épinglée : même mécanique que l'ordi (progression du scroll,
              pellicule verticale), sur une colonne. Texte de l'écran en cours au-dessus, écran de l'app dessous,
              3 points de progression en bas. Repli sur la mise en page empilée si « Réduire les animations »
              est activé ou si l'écran est trop bas. */}
            {!isDesktop && !reduceMotion && !isShortScreen && (
            <div ref={stickyTrackRef} className="md:hidden relative -mt-8 h-[250svh]">
              <div className="sticky top-0 flex h-svh flex-col pt-[4.75rem] pb-5 px-5">
                <h2 className="font-landing font-bold text-landing-black text-xl text-center mb-3">
                  {appSectionTitle}
                </h2>

                {/* Les 3 textes sont superposés dans la même cellule : la hauteur réservée est celle du plus
                  long, donc rien ne saute quand le texte change. */}
                <ol className="grid mb-3">
                  {appSlides.map((slide, index) => {
                    // Fondu net : le texte sortant disparaît avant que le suivant apparaisse (jamais deux textes lisibles à moitié)
                    const visibility = Math.min(1, Math.max(0, (0.45 - Math.abs(filmOffset - index)) / 0.2));
                    return (
                      <li
                        key={slide.key}
                        className="[grid-area:1/1] flex flex-col items-center justify-end"
                        style={{ opacity: visibility }}
                        aria-hidden={visibility < 0.5 ? true : undefined}
                        aria-current={visibility > 0.5 ? "step" : undefined}
                      >
                        <p className="font-landing font-bold uppercase tracking-wide text-landing-black text-base text-center mb-1">
                          {slide.title}
                        </p>
                        <p className="text-landing-black text-[15px] font-medium text-center leading-snug max-w-[340px]">
                          {slide.caption}
                        </p>
                      </li>
                    );
                  })}
                </ol>

                {/* Cadre de l'écran : prend toute la hauteur restante, au format 9/16 */}
                <div className="flex min-h-0 flex-1 justify-center">
                  <div className="relative h-full max-w-full aspect-[9/16] overflow-hidden">
                    {appSlides.map((slide, index) => (
                      <img
                        key={slide.key}
                        src={slide.src}
                        alt={slide.alt}
                        aria-hidden={Math.abs(filmOffset - index) > 0.5 ? true : undefined}
                        className="absolute inset-0 h-full w-full object-contain will-change-transform"
                        style={{
                          transform: `translateY(calc(${(index - filmOffset) * 100}% + ${(index - filmOffset) * 2}rem))`,
                        }}
                        loading="lazy"
                      />
                    ))}
                  </div>
                </div>

                {/* Indicateur de progression : le point de l'écran en cours s'allonge */}
                <div className="mt-3 flex justify-center gap-2" aria-hidden="true">
                  {appSlides.map((slide, index) => (
                    <span
                      key={slide.key}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        Math.round(filmOffset) === index ? "w-6 bg-landing-black" : "w-2 bg-landing-black/25"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
            )}

            {/* [Sticky Scroll section 2] Version mobile empilée (repli : animations réduites ou écran trop bas) */}
            {!isDesktop && (reduceMotion || isShortScreen) && (
            <div className="md:hidden mx-auto max-w-7xl px-5 md:px-10">
              <h2 className="font-landing font-bold text-landing-black text-xl md:text-3xl text-center mb-10 md:mb-14">
                {appSectionTitle}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 justify-items-center items-stretch gap-12 md:gap-8">
                {appSlides.map((slide) => (
                  <div
                    key={slide.key}
                    className="flex h-full flex-col items-center w-full max-w-[250px] md:max-w-[300px]"
                  >
                    <div className="flex w-full flex-1 flex-col items-center justify-end mb-2">
                      {/* [Titres section 2] Titre en capitales au-dessus de la phrase */}
                      <p className="font-landing font-bold uppercase tracking-wide text-landing-black text-lg md:text-xl text-center px-2 mb-1">
                        {slide.title}
                      </p>
                      <p className="text-landing-black text-base md:text-lg font-medium text-center px-2 leading-tight md:leading-tight">
                        {slide.caption}
                      </p>
                    </div>
                    <img src={slide.src} alt={slide.alt} className="w-full h-auto object-contain" loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
            )}

            {/* [Sticky Scroll section 2] Version ordi uniquement : piste haute de 300vh.
              Le cadre intérieur reste épinglé (sticky) pendant que le scroll de la piste
              fait apparaître successivement les 3 images et leurs textes ; à la fin de la
              piste, l'épinglage se termine et la page reprend son défilement normal. */}
            {isDesktop && (
            <div ref={stickyTrackRef} className="hidden md:block relative h-[300vh]">
              <div className="sticky top-0 flex h-svh flex-col justify-center pt-20">
                <div className="mx-auto w-full max-w-7xl px-10">
                  <h2 className="font-landing font-bold text-landing-black text-3xl text-center mb-10">
                    {appSectionTitle}
                  </h2>

                  <div className="grid grid-cols-2 items-center gap-16">
                    {/* [Sticky Scroll section 2] Colonne gauche : seul le texte de l'image en cours est affiché
                      (les 3 textes sont superposés dans la même cellule et fondus selon le scroll) */}
                    <ol className="grid">
                      {appSlides.map((slide, index) => {
                        // [Manège vertical v2] Le texte suit l'image présente dans le cadre (fondu autour du milieu du glissement)
                        const visibility = Math.min(1, Math.max(0, (0.75 - Math.abs(filmOffset - index)) / 0.5));
                        return (
                          <li
                            key={slide.key}
                            className="[grid-area:1/1]"
                            style={{ opacity: visibility }}
                            aria-hidden={visibility < 0.5 ? true : undefined}
                            aria-current={visibility > 0.5 ? "step" : undefined}
                          >
                            {/* [Titres section 2] Titre en capitales au-dessus de la phrase */}
                            <p className="font-landing font-bold uppercase tracking-wide text-landing-black text-2xl mb-2">
                              {slide.title}
                            </p>
                            <p className="text-landing-black text-2xl font-medium leading-tight">{slide.caption}</p>
                          </li>
                        );
                      })}
                    </ol>

                    {/* [Sticky Scroll section 2] Colonne droite : les 3 images superposées, interpolées selon le scroll */}
                    {/* [Sticky Scroll section 2] Image agrandie : occupe la hauteur disponible sous le titre */}
                    {/* [Sticky Scroll section 2 — Manège vertical] Cadre fixe qui masque ce qui dépasse :
                        les 3 images forment une pellicule verticale continue qui glisse vers le haut. */}
                    <div className="relative mx-auto aspect-[9/16] h-[min(calc(100svh-11rem),900px)] overflow-hidden">
                      {appSlides.map((slide, index) => {
                        const visibility = slideVisibility(index);
                        // [Manège vertical] Position de l'image dans la pellicule : 0 = dans le cadre,
                        // négatif = sortie par le haut, positif = en attente sous le cadre.
                        const offset = reduceMotion ? Math.round(filmOffset) : filmOffset;
                        return (
                          <img
                            key={slide.key}
                            src={slide.src}
                            alt={slide.alt}
                            aria-hidden={visibility < 0.5 ? true : undefined}
                            className="absolute inset-0 h-full w-full object-contain will-change-transform"
                            // [Manège vertical v3] Espace de 3rem entre chaque image de la pellicule
                            style={{
                              transform: `translateY(calc(${(index - offset) * 100}% + ${(index - offset) * 3}rem))`,
                            }}
                            loading="lazy"
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            )}
          </section>
        </div>

        <section className="bg-landing-paper py-16 md:py-24 overflow-hidden" aria-labelledby="testimonials-title">
          <div className="mx-auto max-w-6xl px-6 md:px-10 mb-10 md:mb-14">
            <h2
              id="testimonials-title"
              className="font-heading text-4xl sm:text-5xl md:text-6xl uppercase leading-none"
            >
              {language === "fr"
                ? "Retours de la communauté"
                : language === "es"
                  ? "Opiniones de la comunidad"
                  : language === "pt"
                    ? "Comentários da comunidade"
                    : language === "de"
                      ? "Feedback der Community"
                      : language === "it"
                        ? "Recensioni della community"
                        : "Community feedback"}
            </h2>
          </div>
          <div className="relative w-full overflow-hidden">
            <div className="landing-marquee flex w-max items-stretch">
              {[0, 1].map((half) => (
                <div key={half} className="flex items-stretch gap-6 pr-6" aria-hidden={half === 1}>
                  {communityTestimonials.map((t, i) => (
                    <div
                      key={i}
                      className={`flex w-[280px] md:w-[360px] flex-shrink-0 flex-col rounded-2xl p-6 md:p-8 ${
                        testimonialTints[i % testimonialTints.length]
                      }`}
                    >
                      <p className="mb-3 text-lg md:text-xl font-bold text-landing-black">
                        {pickTestimonialTheme(t, language)}
                      </p>
                      <p className="text-base md:text-lg text-landing-black leading-snug">
                        <img
                          src={t.image}
                          alt=""
                          loading="lazy"
                          className="float-left mr-4 h-12 w-12 md:h-14 md:w-14 rounded-full object-cover"
                        />
                        {pickTestimonialQuote(t, language)}
                      </p>
                      {/* [Avis crédibilisés] prénom + note + badge du store d'origine */}
                      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                        <div>
                          <p className="font-bold text-landing-black">{t.author}</p>
                          <div className="flex gap-0.5 text-landing-black" aria-label={`${t.rating}/5`}>
                            {[1, 2, 3, 4, 5].map((n) => (
                              <svg key={n} viewBox="0 0 20 20" className={`h-4 w-4 ${n <= t.rating ? "" : "opacity-25"}`} fill="currentColor" aria-hidden="true">
                                <path d="M10 1.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L10 14.9l-5.25 2.7 1-5.8L1.5 7.7l5.9-.9z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1.5 self-end translate-y-1 text-sm md:text-base font-semibold text-landing-black/70">
                          {t.store === "ios" ? (
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.47.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.76 2.28-1.6 2.78-.41 6.9 1.15 9.16.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.4-.92-2.42-3.66zM14.1 5.86c.63-.77 1.06-1.83.94-2.89-.91.04-2.02.61-2.67 1.37-.58.67-1.1 1.76-.96 2.8 1.02.08 2.06-.52 2.69-1.28z"/></svg>
                          ) : (
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M3.6 2.2c-.2.2-.3.6-.3 1v17.6c0 .4.1.8.3 1l9.8-9.8L3.6 2.2zm10.8 8.8l2.8-2.8L5.3 1.4l9.1 9.6zm0 2l-9.1 9.6 11.9-6.8-2.8-2.8zm6.3-2.3l-2.5-1.4-3 3 3 3 2.5-1.4c.9-.5.9-1.7 0-2.2z"/></svg>
                          )}
                          {t.store === "ios" ? "App Store" : "Google Play"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* [Section 4 fond identique à la section 2] même couleur de fond et mêmes coins arrondis */}
        {/* [Espace avant FAQ] marge basse pour laisser respirer entre « Comment ça marche ? » et la FAQ */}
        <section
          className="bg-landing-mist rounded-t-3xl md:rounded-t-[2.5rem] py-16 md:py-24 mb-6 md:mb-10"
          aria-labelledby="steps-title"
        >
          <div className="mx-auto max-w-6xl px-6 md:px-10 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-16">
            <h2
              id="steps-title"
              className="font-heading text-4xl sm:text-5xl md:text-6xl uppercase leading-none mb-8 md:mb-0"
            >
              {language === "fr"
                ? "Comment ça marche ?"
                : language === "es"
                  ? "¿Cómo funciona?"
                  : language === "pt"
                    ? "Como funciona?"
                    : language === "de"
                      ? "Wie funktioniert es?"
                      : language === "it"
                        ? "Come funziona?"
                        : "How it works"}
            </h2>
            <div>
              {/* Step 1 */}
              <div className="flex items-start gap-5 py-5 md:py-7">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-landing-ink flex items-center justify-center text-landing-paper font-heading text-3xl">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-lg md:text-xl mb-1">
                    {language === "fr"
                      ? "Téléchargez l'app"
                      : language === "es"
                        ? "Descarga la app"
                        : language === "pt"
                          ? "Descarregue a app"
                          : language === "de"
                            ? "Lade die App herunter"
                            : language === "it"
                              ? "Scarica l’app"
                              : "Download the app"}
                  </h3>
                  <p className="text-lg font-medium text-landing-ink/75">
                    {language === "fr" ? (
                      <>
                        Disponible <span className="text-xl font-semibold">gratuitement</span> sur iOS et Android
                      </>
                    ) : language === "es" ? (
                      <>
                        Disponible <span className="text-xl font-semibold">gratis</span> en iOS y Android
                      </>
                    ) : language === "pt" ? (
                      <>
                        Disponível <span className="text-xl font-semibold">gratuitamente</span> em iOS e Android
                      </>
                    ) : language === "de" ? (
                      <>
                        <span className="text-xl font-semibold">Kostenlos</span> verfügbar für iOS und Android
                      </>
                    ) : language === "it" ? (
                      <>
                        Disponibile <span className="text-xl font-semibold">gratuitamente</span> su iOS e Android
                      </>
                    ) : (
                      <>
                        Available <span className="text-xl font-semibold">for free</span> on iOS and Android
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start gap-5 border-t border-landing-ink/20 py-5 md:py-7">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-landing-ink flex items-center justify-center text-landing-paper font-heading text-3xl">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-lg md:text-xl mb-1">
                    {language === "fr"
                      ? "Sélectionnez votre aéroport et numéro de vol"
                      : language === "es"
                        ? "Selecciona tu aeropuerto y número de vuelo"
                        : language === "pt"
                          ? "Selecione o seu aeroporto e número de voo"
                          : language === "de"
                            ? "Wähle deinen Flughafen und deine Flugnummer"
                            : language === "it"
                              ? "Seleziona il tuo aeroporto e il numero di volo"
                              : "Select your airport and flight number"}
                  </h3>
                  <p className="text-lg font-medium text-landing-ink/75">
                    {language === "fr" ? (
                      <>
                        Plus de <span className="text-xl font-semibold">7000 aéroports</span> dans le monde
                      </>
                    ) : language === "es" ? (
                      <>
                        Más de <span className="text-xl font-semibold">7000 aeropuertos</span> en todo el mundo
                      </>
                    ) : language === "pt" ? (
                      <>
                        Mais de <span className="text-xl font-semibold">7000 aeroportos</span> em todo o mundo
                      </>
                    ) : language === "de" ? (
                      <>
                        Über <span className="text-xl font-semibold">7.000 Flughäfen</span> weltweit
                      </>
                    ) : language === "it" ? (
                      <>
                        Più di <span className="text-xl font-semibold">7000 aeroporti</span> nel mondo
                      </>
                    ) : (
                      <>
                        More than <span className="text-xl font-semibold">7,000 airports</span> worldwide
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start gap-5 border-t border-landing-ink/20 py-5 md:py-7">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-landing-ink flex items-center justify-center text-landing-paper font-heading text-3xl">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-lg md:text-xl mb-1">
                    {language === "fr"
                      ? "Anticipez les étapes de votre parcours et les imprévus"
                      : language === "es"
                        ? "Anticipa las etapas de tu recorrido y los imprevistos"
                        : language === "pt"
                          ? "Antecipe as etapas do seu percurso e os imprevistos"
                          : language === "de"
                            ? "Antizipiere die Etappen deiner Reise und unvorhergesehene Ereignisse"
                            : language === "it"
                              ? "Anticipa le tappe del tuo percorso e gli imprevisti"
                              : "Anticipate the stages of your journey and any unforeseen events"}
                  </h3>
                  <p className="text-lg font-medium text-landing-ink/75">
                    {language === "fr"
                      ? "Découvrez les signalements et voyageurs autour de vous"
                      : language === "es"
                        ? "Descubre las alertas y viajeros a tu alrededor"
                        : language === "pt"
                          ? "Descubra os alertas e viajantes à sua volta"
                          : language === "de"
                            ? "Entdecke Meldungen und Reisende in deiner Nähe"
                            : language === "it"
                              ? "Scopri le segnalazioni e i viaggiatori intorno a te"
                              : "Discover reports and travelers around you"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* [Communauté fond blanc] fond blanc assorti au fond de page au lieu du bleu ciel — section déplacée avant la FAQ */}
        <section className="bg-landing-paper py-16 md:py-24" aria-labelledby="community-title">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <h2
              id="community-title"
              className="font-heading uppercase leading-none text-landing-black text-4xl sm:text-5xl md:text-6xl text-center mb-10 md:mb-14"
            >
              {communityTitle(language)}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 justify-items-center items-stretch gap-12 md:gap-8">
              {communityItems.map((item, index) => (
                <div key={index} className="flex h-full flex-col items-center w-full max-w-[250px] md:max-w-[300px]">
                  <div className="flex w-full flex-1 items-end justify-center mb-2">
                    <p className="text-landing-black text-base md:text-lg font-semibold text-center px-2 leading-tight md:leading-tight">
                      {pickCommunityCaption(item, language)}
                    </p>
                  </div>
                  <video
                    src={[communauteVideo1.url, communauteVideo2.url, communauteVideo3.url][index]}
                    className="w-full aspect-[9/16] rounded-2xl object-cover border border-landing-ink/15"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* [FAQ arrondie] Bords arrondis en haut ET en bas — section déplacée après « Rejoindre la communauté » */}
        <section
          className="bg-landing-periwinkle-soft text-landing-black py-16 md:py-24 rounded-3xl md:rounded-[2.5rem]"
          aria-labelledby="faq-title"
        >
          <div className="mx-auto max-w-6xl px-6 md:px-10 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-16">
            <h2
              id="faq-title"
              className="font-heading text-4xl sm:text-5xl md:text-6xl uppercase leading-none mb-8 md:mb-0"
            >
              FAQ
            </h2>
            <div className="divide-y divide-landing-ink/20">
              {faqItems.map((item, index) => (
                <div key={index}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    aria-expanded={openFaq === index}
                    className="w-full py-5 md:py-6 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-semibold text-lg md:text-xl">{pickFaqQuestion(item, language)}</span>
                    {openFaq === index ? (
                      <ChevronUp className="h-5 w-5 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-5 w-5 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                  {openFaq === index && (
                    <p className="pb-5 md:pb-7 max-w-2xl text-base md:text-lg leading-relaxed text-landing-black">
                      {pickFaqAnswer(item, language)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-landing-paper py-16 md:py-24" aria-labelledby="partners-title">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <h2
              id="partners-title"
              className="font-heading uppercase leading-none text-landing-black text-4xl sm:text-5xl md:text-6xl text-center mb-10 md:mb-14"
            >
              {language === "fr"
                ? "Ils nous soutiennent"
                : language === "es"
                  ? "Ellos nos apoyan"
                  : language === "pt"
                    ? "Eles nos apoiam"
                    : language === "de"
                      ? "Sie unterstützen uns"
                      : language === "it"
                        ? "Ci sostengono"
                        : "They support us"}
            </h2>
            <div className="overflow-hidden">
              <div className="landing-marquee flex w-max items-center">
                {[0, 1].map((half) => (
                  <div key={half} className="flex items-center gap-8 pr-8 md:gap-10 md:pr-10" aria-hidden={half === 1}>
                    {[
                      { name: "La French Tech", src: partenaireFrenchTech.url },
                      { name: "Bpifrance", src: partenaireBpifrance.url, big: true },
                      { name: "Paris je t’aime", src: partenaireParisJeTaime.url },
                      { name: "Station F", src: partenaireStationF.url },
                      { name: "Paris&Co", src: partenaireParisAndCo.url },
                    ].map((partner) => (
                      <div
                        key={partner.name}
                        className={`flex flex-shrink-0 items-center justify-center ${partner.big ? "h-32 w-40 md:h-40 md:w-52" : "h-28 w-32 md:h-32 md:w-44"}`}
                      >
                        <img
                          src={partner.src}
                          alt={partner.name}
                          className="max-h-full max-w-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* [Section partenariat] Nouvelle section « Partner With Noustep » sous « Ils nous soutiennent » */}
        {/* [Partenariat carte] Mise en page façon carte : fond bleu pastel arrondi, photo à gauche, texte aligné à gauche à droite */}
        <section className="bg-landing-paper pt-0 pb-16 md:pt-0 md:pb-24" aria-labelledby="partner-cta-title">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="grid items-center gap-8 rounded-3xl bg-landing-sky p-5 md:grid-cols-2 md:gap-16 md:rounded-[2.5rem] md:p-10">
              <img
                src={voyageursAeroport.url}
                alt=""
                className="aspect-square w-full rounded-3xl object-cover object-center md:aspect-auto md:h-[640px] md:rounded-[2.5rem]"
                loading="lazy"
              />
              <div className="text-left px-1 pb-4 md:px-0 md:pb-0">
                {/* [Partenariat titre] Taille normale des titres de section (identique à « FAQ ») */}
                <h2
                  id="partner-cta-title"
                  className="font-heading uppercase leading-none text-landing-black text-4xl sm:text-5xl md:text-6xl mb-6 md:mb-8"
                >
                  {language === "fr"
                    ? "Partenaires"
                    : language === "es"
                      ? "Socios"
                      : language === "pt"
                        ? "Parceiros"
                        : language === "de"
                          ? "Partner"
                          : language === "it"
                            ? "Partner"
                            : "Partners"}
                </h2>
                {/* [Partenariat paragraphe XL] texte 3x plus grand, en gras, accroche en vert #17613B */}
                <p className="text-landing-black text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                  <span className="text-landing-forest">
                    {language === "fr"
                      ? "Touchez des milliers de voyageurs"
                      : language === "es"
                        ? "Llega a miles de viajeros"
                        : language === "pt"
                          ? "Alcance milhares de viajantes"
                          : language === "de"
                            ? "Erreichen Sie Tausende von Reisenden"
                            : language === "it"
                              ? "Raggiungi migliaia di viaggiatori"
                              : "Reach thousands of travellers"}
                  </span>
                  {language === "fr"
                    ? " : dans les villes, dans les aéroports, à travers notre appli et nos canaux de communication – le tout au même endroit"
                    : language === "es"
                      ? ": en las ciudades, en los aeropuertos, a través de nuestra app y canales de comunicación – todo en un solo lugar"
                      : language === "pt"
                        ? ": nas cidades, nos aeroportos, através da nossa app e canais de comunicação – tudo num só lugar"
                        : language === "de"
                          ? ": in Städten, an Flughäfen, über unsere App und Kommunikationskanäle – alles an einem Ort"
                          : language === "it"
                            ? ": nelle città, negli aeroporti, attraverso la nostra app e i canali di comunicazione – tutto in un unico posto"
                            : ": in cities, at airports, through our app and communication channels – all in one place"}
                </p>
                {/* [Partenariat CTA] Bouton « Become a partner » sous le paragraphe (multilingue) — ouvre la page dédiée /partners */}
                <Link
                  to="/partners"
                  className="mt-8 md:mt-10 inline-flex items-center justify-center gap-3 bg-landing-black/85 text-white hover:bg-landing-black/70 rounded-2xl px-6 py-3 font-semibold text-lg transition-colors min-w-[240px] shadow-[0_4px_0_rgba(0,0,0,0.35)]"
                >
                  {language === "fr"
                    ? "Découvrir"
                    : language === "es"
                      ? "Descubrir"
                      : language === "pt"
                        ? "Descobrir"
                        : language === "de"
                          ? "Ontdekken"
                          : language === "it"
                            ? "Scopri"
                            : "Discover"}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="newsletter" className="bg-landing-paper py-20 md:py-28" aria-labelledby="newsletter-title">
          <div className="mx-auto max-w-6xl px-6 md:px-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8 md:gap-12">
            <div>
              <h2
                id="newsletter-title"
                className="font-heading text-4xl sm:text-5xl md:text-6xl uppercase leading-none max-w-2xl"
              >
                {newsletterCopy.headline}
              </h2>
              <p className="mt-5 text-lg md:text-xl max-w-xl">{newsletterCopy.body}</p>
            </div>
            <Button
              asChild
              className="h-auto rounded-md bg-landing-ink text-landing-paper hover:bg-landing-ink/85 font-semibold text-lg px-7 py-5 shrink-0 self-start md:self-auto"
            >
              <a href={newsletterUrl} target="_blank" rel="noopener noreferrer">
                {newsletterCopy.action}
                <ArrowUpRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </section>
      </main>

      {/* [Footer arrondi] Bords arrondis en haut de la section finale (CGU etc.) */}
      <footer className="bg-landing-mist text-landing-ink py-10 md:py-14 rounded-t-3xl md:rounded-t-[2.5rem]">
        <div className="max-w-4xl mx-auto px-5">
          {/* Social Links */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-2 mb-8">
            <span className="text-landing-ink/70 text-base text-center sm:text-left">
              {language === "fr"
                ? "La communauté continue sur :"
                : language === "es"
                  ? "La comunidad continúa en:"
                  : language === "pt"
                    ? "A comunidade continua no:"
                    : language === "de"
                      ? "Die Community geht weiter auf:"
                      : language === "it"
                        ? "La community continua su:"
                        : "The community continues on:"}
            </span>
            {/* [Footer] icônes Instagram + LinkedIn côte à côte, espacées */}
            <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/noustep_fr/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-landing-ink/70 hover:text-landing-forest transition-colors"
            >
              <img src={instagramFooter.url} alt="Instagram" className="h-7 w-7" />
            </a>
            {/* [Footer] lien LinkedIn à côté d'Instagram */}
            <a
              href="https://fr.linkedin.com/company/noustep"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-landing-ink/70 hover:text-landing-forest transition-colors"
            >
              {/* [Footer] icône LinkedIn fournie par la cliente, à la place du SVG */}
              <img src={linkedinFooter.url} alt="LinkedIn" className="h-7 w-7" />
            </a>
            </div>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-6 text-sm text-landing-ink/70 mb-6">
            <Link to="/terms-of-service" className="hover:text-landing-forest transition-colors">
              {language === "fr"
                ? "CGU"
                : language === "es"
                  ? "Condiciones"
                  : language === "pt"
                    ? "Termos"
                    : language === "de"
                      ? "AGB"
                      : language === "it"
                        ? "Condizioni d’uso"
                        : "Terms"}
            </Link>
            <Link to="/privacy-policy" className="hover:text-landing-forest transition-colors">
              {language === "fr"
                ? "Confidentialité"
                : language === "es"
                  ? "Privacidad"
                  : language === "pt"
                    ? "Privacidade"
                    : language === "de"
                      ? "Datenschutz"
                      : "Privacy"}
            </Link>
            <Link to="/sales-terms" className="hover:text-landing-forest transition-colors">
              {language === "fr"
                ? "CGV"
                : language === "es"
                  ? "Condiciones de venta"
                  : language === "pt"
                    ? "Condições de venda"
                    : language === "de"
                      ? "Verkaufsbedingungen"
                      : language === "it"
                        ? "Condizioni di vendita"
                        : "Sales Terms"}
            </Link>
            <Link to="/cookie-policy" className="hover:text-landing-forest transition-colors">
              Cookies
            </Link>
            <Link to="/support" className="hover:text-landing-forest transition-colors">
              FAQ
            </Link>
            {/* Modification : Ajout du lien vers la newsletter Brevo dans le footer, à côté de la FAQ */}
            <a
              href="https://09c2728a.sibforms.com/serve/MUIFAHfAJb2KmfOz7qR4FhbgnwnS-D0eA7CN2h0d_iWyzrMoCJecyiswxwWstfYAQRQoRB3ZvlbzR_kls5Qv1N1VhhoYk7Q423jQpjVOKuSQDl1EmNlolMaiN8iZXpIUXaj-m3f3CRQz2ga3XXs83PJVwz2NQRkQG0DxPfFZN73WFJcwoZcw0bMvef53or3PSsgmE2AZh_4MQ57beA=="
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-landing-forest transition-colors"
            >
              Newsletter
            </a>
          </div>

          {/* Copyright */}
          <p className="text-center text-sm text-landing-ink/60">
            © {new Date().getFullYear()} Noustep.{" "}
            {language === "fr"
              ? "Tous droits réservés."
              : language === "es"
                ? "Todos los derechos reservados."
                : language === "pt"
                  ? "Todos os direitos reservados."
                  : language === "de"
                    ? "Alle Rechte vorbehalten."
                    : language === "it"
                      ? "Tutti i diritti riservati."
                      : "All rights reserved."}
          </p>
        </div>
      </footer>

      {/* [QR stores] Fenêtre du code QR : ouverte par un clic sur un bouton store, sur ordinateur uniquement */}
      {qrStore && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={qrStore === "ios" ? "App Store" : "Google Play"}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-landing-black/70 p-6"
          onClick={() => setQrStore(null)}
        >
          <div className="relative w-full max-w-[420px]" onClick={(e) => e.stopPropagation()}>
            <img
              // [QR stores] Code QR en anglais pour toutes les langues sauf le français
              src={
                (qrStore === "ios"
                  ? language === "fr"
                    ? qrIphone
                    : qrIphoneEn
                  : language === "fr"
                    ? qrAndroid
                    : qrAndroidEn
                ).url
              }
              alt={
                language === "fr"
                  ? "Télécharger l'application : scannez le code QR"
                  : language === "es"
                    ? "Descarga la aplicación: escanea el código QR"
                    : language === "pt"
                      ? "Baixe o aplicativo: escaneie o código QR"
                      : language === "de"
                        ? "App herunterladen: QR-Code scannen"
                        : language === "it"
                          ? "Scarica l'app: scansiona il codice QR"
                          : "Download the app: scan the QR code"
              }
              className="w-full rounded-3xl"
            />
            <button
              type="button"
              onClick={() => setQrStore(null)}
              aria-label={
                language === "fr"
                  ? "Fermer"
                  : language === "es"
                    ? "Cerrar"
                    : language === "pt"
                      ? "Fechar"
                      : language === "de"
                        ? "Schließen"
                        : language === "it"
                          ? "Chiudi"
                          : "Close"
              }
              className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-landing-black text-white shadow-[0_4px_0_rgba(0,0,0,0.35)] transition-opacity hover:opacity-70"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
