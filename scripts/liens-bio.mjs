// Liens en bio : une page noustep.com/go/<compte> par compte de réseau social.
// La page note le clic (table Supabase « link_clicks »), puis envoie la personne
// vers l'App Store (iPhone), le Play Store (Android) ou le site (ordinateur).
//
// ➜ Pour ajouter un compte : ajoutez une ligne ci-dessous (lettres minuscules, chiffres, tirets).
//    Le lien à mettre en bio sera alors https://noustep.com/go/<le-nom>

export const COMPTES = [
  "instagram-noustep",
  "instagram-ugc",
  "tiktok-noustep",
  "tiktok-ugc",
  "linkedin",
  "youtube",
  "facebook",
];

// Identifiants des stores (ne pas modifier).
export const APPLE_APP_ID = "6757780767";
export const APPLE_PROVIDER_TOKEN = "128418474"; // « pt » d'App Store Connect (le même pour toutes les campagnes)
export const ANDROID_PACKAGE = "com.noustep.noustep";
