// [Page /partners] Structure des textes des 3 volets (un fichier par langue dans ce dossier).

export type VoletKey = "marques" | "entreprises" | "service-client";
export const VOLET_KEYS: VoletKey[] = ["marques", "entreprises", "service-client"];

export interface Volet {
  /** Libellé de l'onglet et phrase d'accroche sous l'onglet */
  tab: string;
  tagline: string;
  /** Balises Google propres à l'adresse /partners/<volet> */
  seoTitle: string;
  seoDescription: string;
  /** Titre (H2) et introduction */
  title: string;
  intro: string[];
  /** Titre de la partie vidéos (volet Marques uniquement) */
  channelsTitle?: string;
  benefitsTitle: string;
  benefits: [string, string][];
  /** Paragraphe complémentaire (volet Entreprises : ce que l'entreprise y gagne) */
  extra?: { title: string; text: string };
  stepsTitle: string;
  steps: [string, string][];
  /** Preuve : témoignage client (« quote ») ou exemple de collaboration (« case ») */
  proof: { kind: "quote" | "case"; text: string; author: string };
  faq: [string, string][];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  mailSubject: string;
  /** Données structurées : nom du service et public visé */
  serviceName: string;
  audience: string;
}

export interface PartnersContent {
  heroTitle: string;
  heroSubtitle: string;
  tabsLabel: string;
  proofQuoteTitle: string;
  proofCaseTitle: string;
  caseTag: string;
  faqTitle: string;
  aboutTitle: string;
  /** Phrase de définition de Noustep, reprise telle quelle par les IA */
  definition: string;
  updated: string;
  seeAlso: string;
  volets: Record<VoletKey, Volet>;
}
