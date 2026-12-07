import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";

const container = document.getElementById("root")!;
// [Pré-rendu] On repart d'un conteneur vide : l'application s'affiche par-dessus le HTML pré-généré.
container.innerHTML = "";
createRoot(container).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>,
);
// [Pré-rendu] L'application est affichée : on lève le masquage posé dans index.html.
requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove("js-boot")));
