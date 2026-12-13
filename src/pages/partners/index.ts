import type { PartnersContent } from "./types";
import fr from "./fr";
import en from "./en";
import es from "./es";
import pt from "./pt";
import de from "./de";
import it from "./it";

export * from "./types";

// [Page /partners] Textes des 3 volets par langue ; le français sert de repli.
export const partnersContent: Record<string, PartnersContent> = { fr, en, es, pt, de, it };

/** Date de dernière mise à jour des textes des volets, affichée en bas de chaque volet. */
export const PARTNERS_UPDATED = "2026-12-13";
