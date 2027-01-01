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
  "linkedin-linelle", // page personnelle LinkedIn de Linelle Tropnas
  "youtube",
  "facebook",
  "facebook-ugc",
];

// Adresses courtes affichées en bio → compte auquel le clic est attribué.
// Ex. noustep.com/insta compte comme « instagram-ugc ». (Les adresses /go/<compte> marchent toujours.)
export const ADRESSES_COURTES = {
  app: "instagram-noustep",
  insta: "instagram-ugc",
  appli: "tiktok-noustep",
  tiktok: "tiktok-ugc",
  fb: "facebook-ugc",
};

// Comptes dont le lien envoie vers le site noustep.com au lieu du store
// (ex. TikTok bloque les liens vers les stores pour les comptes non « Entreprise »).
export const VERS_LE_SITE = ["tiktok-ugc"];

// Comptes dont le lien affiche une petite page à 2 boutons (app + newsletter), sans redirection.
export const PAGE_BOUTONS = ["tiktok-noustep", "youtube"];
export const NEWSLETTER_URL = "https://09c2728a.sibforms.com/serve/MUIFAHfAJb2KmfOz7qR4FhbgnwnS-D0eA7CN2h0d_iWyzrMoCJecyiswxwWstfYAQRQoRB3ZvlbzR_kls5Qv1N1VhhoYk7Q423jQpjVOKuSQDl1EmNlolMaiN8iZXpIUXaj-m3f3CRQz2ga3XXs83PJVwz2NQRkQG0DxPfFZN73WFJcwoZcw0bMvef53or3PSsgmE2AZh_4MQ57beA==";

// Liens courts vers un formulaire (ex. noustep.com/checklist) : le clic est noté dans « link_clicks »
// (compte = le nom court), puis la personne est envoyée vers le formulaire.
export const LIENS_FORMULAIRES = {
  // Checklist « 10 réflexes pour voyager serein » (formulaire Brevo, envoyé en DM après un commentaire AVION)
  checklist: "https://09c2728a.sibforms.com/serve/MUIFALGarCXiwjkhkzdl6HMx683YaVzip6h-Up6vh7wIZKAP6EGRonHWSFATX2NyyQwMrtLDUAWCaZxPiAJtnB3hhs3_HU9WAJixyfcaAnEGsNtRcAChBhDsrWSgy0cPe0yGJG3CU3BBcl7koBx_Qkw-b-BTCAB2sEwHFRBBXns7U2in-gIbqLX0fYR0V-j8M23jpTgS7i4B-HK8ug==",
};

// Identifiants des stores (ne pas modifier).
export const APPLE_APP_ID = "6757780767";
export const APPLE_PROVIDER_TOKEN = "128418474"; // « pt » d'App Store Connect (le même pour toutes les campagnes)
export const ANDROID_PACKAGE = "com.noustep.noustep";
