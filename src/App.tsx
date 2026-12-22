import React from "react";
import PartnersPage from "./pages/PartnersPage";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Helmet } from "react-helmet-async";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import CookiePolicy from "./pages/CookiePolicy";
import SalesTerms from "./pages/SalesTerms";
import About from "./pages/About";
import DeleteAccount from "./pages/DeleteAccount";
import Support from "./pages/Support";
import { useClarityPageTracking } from "@/hooks/useClarityPageTracking";

const AppContent = () => {
  useClarityPageTracking();
  return null;
};

const defaultTitle = "Noustep – Temps de parcours en aéroport et conseils de voyageurs";
const defaultDescription =
  "Noustep estime votre temps de parcours en aéroport, de l'entrée à la porte d'embarquement, en 3 étapes personnalisées. Alertes et entraide en temps réel par la communauté de voyageurs.";

// Balises publiques par défaut ; /partners les remplace par ses propres contenus localisés.
const PublicHead = () => {
  const { pathname } = useLocation();
  // [SEO] Adresse officielle toujours sans « / » final : GitHub Pages sert aussi /about/ (le dossier),
  // et Google choisissait cette variante comme adresse officielle (« Page en double »).
  const path = pathname.replace(/\/+$/, "");
  const canonical = `https://noustep.com${path === "" ? "/" : path}`;

  return (
    <Helmet>
      <title>{defaultTitle}</title>
      <meta name="description" content={defaultDescription} />
      <link rel="canonical" href={canonical} />
      <meta property="og:site_name" content="Noustep" />
      <meta property="og:title" content={defaultTitle} />
      <meta property="og:description" content={defaultDescription} />
      <meta property="og:url" content={canonical} />
      <meta name="twitter:title" content={defaultTitle} />
      <meta name="twitter:description" content={defaultDescription} />
    </Helmet>
  );
};

// [Navigation] Replace le scroll en haut de page à chaque changement de route,
// sauf entre deux volets de la page Partenaires (la page gère alors elle-même le défilement).
const ScrollToTop = () => {
  const { pathname } = useLocation();
  const previous = React.useRef(pathname);
  React.useEffect(() => {
    const betweenPartnerTabs = previous.current.startsWith("/partners") && pathname.startsWith("/partners");
    previous.current = pathname;
    if (!betweenPartnerTabs) window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => {
  return (
    <LanguageProvider>
      <Sonner />
      <BrowserRouter>
        <PublicHead />
        <ScrollToTop />
        <AppContent />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/partners" element={<PartnersPage volet="marques" />} />
          <Route path="/partners/marques" element={<PartnersPage volet="marques" />} />
          <Route path="/partners/entreprises" element={<PartnersPage volet="entreprises" />} />
          <Route path="/partners/service-client" element={<PartnersPage volet="service-client" />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/sales-terms" element={<SalesTerms />} />
          <Route path="/about" element={<About />} />
          <Route path="/delete-account" element={<DeleteAccount />} />
          <Route path="/support" element={<Support />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;
