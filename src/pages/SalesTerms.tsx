import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageToggleButton } from "@/components/LanguageToggleButton";

// [CGV B2B] Conditions générales de vente destinées aux seuls clients professionnels (l'application est
// gratuite pour les voyageurs depuis décembre 2026). Texte validé dans le document « CGV B2B Noustep — projet ».
// Rédigées en français uniquement : un avertissement s'affiche dans les autres langues.

const UPDATED = "2026-12-31";

type Block = string | { list: string[] };
const articles: { title: string; blocks: Block[] }[] = [
  {
    title: "Article 1 – Objet et champ d'application",
    blocks: [
      "Les présentes conditions générales de vente (« CGV ») s'appliquent à toutes les prestations vendues par NOUSTEP à des clients professionnels (le « Client ») : campagnes et partenariats publicitaires auprès des voyageurs (formats dans l'application Noustep, contenus sur les réseaux sociaux, emplacements dans la newsletter), offres destinées aux entreprises pour leurs salariés, et programmes ou pilotes destinés aux services client des marques du voyage (les « Prestations »).",
      "L'application Noustep est gratuite pour les voyageurs : les présentes CGV ne s'appliquent pas à son utilisation, régie par les conditions générales d'utilisation.",
      "Toute commande emporte l'acceptation des présentes CGV, qui prévalent sur les conditions générales d'achat du Client, sauf accord écrit contraire. Le devis, la proposition commerciale ou le contrat signé entre les parties (le « Devis ») précise la Prestation ; en cas de contradiction, le Devis prévaut sur les CGV.",
    ],
  },
  {
    title: "Article 2 – Prestataire",
    blocks: [
      "NOUSTEP, société par actions simplifiée unipersonnelle au capital de 1 000 euros, dont le siège est situé 9 allée Charles Grosperrin, 93300 Aubervilliers, immatriculée au registre du commerce et des sociétés de Bobigny sous le numéro 943 693 002, numéro de TVA intracommunautaire FR61943693002. Contact : support@noustep.com.",
    ],
  },
  {
    title: "Article 3 – Commandes",
    blocks: [
      "Toute Prestation fait l'objet d'un Devis valable 30 jours à compter de son émission. La commande est ferme dès la réception du Devis signé par le Client, ou de son accord écrit, y compris par e-mail.",
      "Toute modification demandée par le Client après la commande (dates, formats, contenus, volume) doit être acceptée par écrit par NOUSTEP et peut donner lieu à un Devis complémentaire.",
    ],
  },
  {
    title: "Article 4 – Prix",
    blocks: [
      "Les prix sont ceux du Devis. Ils sont exprimés en euros hors taxes ; la TVA au taux en vigueur s'y ajoute. Le barème des prix de NOUSTEP est communiqué à tout Client professionnel qui en fait la demande.",
      "Les éventuelles réductions de prix (volume, durée d'engagement, offre de lancement) sont indiquées dans le Devis. Les prix peuvent évoluer ; les Prestations sont facturées au prix du Devis accepté.",
    ],
  },
  {
    title: "Article 5 – Facturation et conditions de règlement",
    blocks: [
      "Sauf mention contraire du Devis, 50 % du prix est facturé à la commande et le solde à la fin de la Prestation. Pour les Prestations de plus de trois mois, la facturation peut être mensuelle.",
      "Les factures sont payables par virement bancaire dans un délai de 30 jours à compter de leur date d'émission. Aucun escompte n'est accordé en cas de paiement anticipé.",
      "Conformément à l'article L441-10 du Code de commerce, tout retard de paiement entraîne de plein droit, dès le lendemain de la date d'échéance et sans rappel préalable :",
      {
        list: [
          "des pénalités de retard calculées au taux d'intérêt appliqué par la Banque centrale européenne à son opération de refinancement la plus récente, majoré de 10 points de pourcentage ;",
          "une indemnité forfaitaire pour frais de recouvrement de 40 euros par facture, sans préjudice d'une indemnisation complémentaire sur justificatifs si les frais engagés sont supérieurs.",
        ],
      },
      "En cas de retard de paiement, NOUSTEP peut également suspendre les Prestations en cours après une mise en demeure restée sans effet pendant 8 jours.",
    ],
  },
  {
    title: "Article 6 – Exécution des Prestations",
    blocks: [
      "NOUSTEP réalise les Prestations avec soin, selon les règles de l'art, dans le cadre d'une obligation de moyens. Les statistiques communiquées au Client (affichages, clics, actions mesurées par liens directs, ouvertures de la newsletter) sont fournies à titre de mesure : NOUSTEP ne garantit aucun résultat commercial.",
      "Le Client fournit les éléments nécessaires (textes, visuels, logos, liens) au plus tard 5 jours ouvrés avant la date de diffusion. Tout retard de sa part peut décaler la diffusion, sans que NOUSTEP en soit responsable. Avant diffusion, NOUSTEP soumet les contenus au Client pour validation ; sans retour sous 2 jours ouvrés, ils sont réputés validés.",
      "NOUSTEP peut refuser ou retirer tout contenu contraire à la loi, trompeur, ou inadapté à son audience de voyageurs, et en informe le Client.",
    ],
  },
  {
    title: "Article 7 – Obligations du Client",
    blocks: [
      "Le Client garantit que les contenus qu'il fournit sont licites, exacts, conformes à la réglementation de la publicité, et qu'il détient tous les droits nécessaires à leur diffusion (droits d'auteur, marques, droit à l'image). Il garantit NOUSTEP contre toute réclamation de tiers à ce sujet.",
    ],
  },
  {
    title: "Article 8 – Propriété intellectuelle",
    blocks: [
      "Le Client accorde à NOUSTEP, pour la durée de la Prestation, une licence non exclusive d'utiliser ses contenus et ses marques pour les besoins de la Prestation. NOUSTEP reste seul titulaire de ses droits sur l'application, le site, la marque Noustep et ses contenus.",
      "Sauf refus écrit du Client, NOUSTEP peut citer son nom et son logo comme référence commerciale.",
    ],
  },
  {
    title: "Article 9 – Données personnelles",
    blocks: [
      "Chaque partie respecte le règlement général sur la protection des données (RGPD) et la loi Informatique et libertés pour les traitements dont elle est responsable. NOUSTEP ne transmet au Client aucune donnée personnelle des voyageurs : les résultats sont communiqués sous forme de statistiques agrégées. Si une Prestation implique un traitement de données pour le compte du Client, notamment des salariés d'une entreprise cliente, un accord de traitement de données est signé entre les parties.",
    ],
  },
  {
    title: "Article 10 – Responsabilité",
    blocks: [
      "La responsabilité de NOUSTEP ne peut être engagée qu'en cas de faute prouvée, pour les seuls dommages directs. Elle est limitée au montant hors taxes payé par le Client au titre de la Prestation concernée. NOUSTEP n'est pas responsable des dommages indirects, tels qu'une perte de chiffre d'affaires, de clientèle ou d'image, ni des interruptions de service dues aux magasins d'applications, aux hébergeurs ou aux réseaux de communication.",
    ],
  },
  {
    title: "Article 11 – Annulation et report",
    blocks: [
      "Le Client peut annuler ou reporter une Prestation par écrit. Jusqu'à 15 jours avant la date de diffusion prévue, l'annulation est sans frais et l'acompte est remboursé. Moins de 15 jours avant, 50 % du prix reste dû. Une Prestation commencée est due en totalité, sauf manquement de NOUSTEP.",
    ],
  },
  {
    title: "Article 12 – Durée et résiliation",
    blocks: [
      "Les Prestations à exécution successive (pilote, accès pour les salariés, partenariat récurrent) ont la durée prévue au Devis. En cas de manquement grave de l'une des parties, l'autre peut résilier la Prestation 30 jours après une mise en demeure par lettre recommandée restée sans effet. Les sommes dues pour la période déjà exécutée restent exigibles.",
    ],
  },
  {
    title: "Article 13 – Force majeure",
    blocks: [
      "Aucune partie n'est responsable d'un retard ou d'une inexécution causé par un cas de force majeure au sens de l'article 1218 du Code civil. Si l'empêchement dure plus de 30 jours, chaque partie peut résilier la Prestation concernée sans indemnité.",
    ],
  },
  {
    title: "Article 14 – Confidentialité",
    blocks: [
      "Chaque partie garde confidentielles les informations non publiques reçues de l'autre (tarifs, statistiques, projets), pendant la Prestation et deux ans après sa fin, sauf obligation légale.",
    ],
  },
  {
    title: "Article 15 – Droit applicable et litiges",
    blocks: [
      "Les présentes CGV sont soumises au droit français. En cas de litige, les parties recherchent d'abord une solution amiable pendant 30 jours. À défaut, le litige est porté devant le tribunal de commerce de Bobigny, y compris en cas de pluralité de défendeurs ou de procédure en référé.",
    ],
  },
  {
    title: "Article 16 – Modification des CGV",
    blocks: [
      "NOUSTEP peut modifier les présentes CGV à tout moment. La version applicable est celle en vigueur à la date de la commande. Ces CGV sont disponibles sur noustep.com et communiquées à tout Client qui en fait la demande.",
    ],
  },
];

// Avertissement affiché hors français : texte réservé aux professionnels, seule la version française fait foi.
const notice: Record<string, string> = {
  en: "These general terms of sale apply to business customers only. They are available in French; the French version prevails.",
  es: "Estas condiciones generales de venta se aplican únicamente a clientes profesionales. Están disponibles en francés; prevalece la versión francesa.",
  pt: "Estas condições gerais de venda aplicam-se apenas a clientes profissionais. Estão disponíveis em francês; prevalece a versão francesa.",
  de: "Diese Allgemeinen Verkaufsbedingungen gelten nur für Geschäftskunden. Sie liegen auf Französisch vor; maßgeblich ist die französische Fassung.",
  it: "Queste condizioni generali di vendita si applicano solo ai clienti professionali. Sono disponibili in francese; fa fede la versione francese.",
};

const SalesTerms = () => {
  const navigate = useNavigate();
  const { t, language } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const updated = new Intl.DateTimeFormat(language, { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${UPDATED}T12:00:00`),
  );

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Conditions générales de vente (clients professionnels) | Noustep</title>
        <meta
          name="description"
          content="Conditions générales de vente de NOUSTEP pour ses clients professionnels : partenariats publicitaires, offres entreprises et programmes service client."
        />
      </Helmet>
      {/* Header */}
      <div className="p-4 flex justify-between items-center">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(-1)}
          className="text-black hover:bg-transparent"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <LanguageToggleButton variant="light" />
      </div>

      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-black mb-2 font-baloo">{t("salesTermsTitle")}</h1>
        <p className="text-black/70 font-baloo mb-6">Clients professionnels</p>

        {notice[language] && (
          <p lang={language} className="mb-6 rounded-lg bg-muted p-4 text-sm text-black font-baloo">
            {notice[language]}
          </p>
        )}

        <div lang="fr" className="prose prose-sm max-w-none text-black font-baloo">
          <p className="mb-10">
            {t("salesTermsLastUpdate")} : <time dateTime={UPDATED}>{updated}</time>
          </p>

          {articles.map((article) => (
            <section key={article.title}>
              <h2 className="text-xl font-semibold text-black mt-12 mb-4">{article.title}</h2>
              {article.blocks.map((block, i) =>
                typeof block === "string" ? (
                  <p key={i} className="mb-3">
                    {block}
                  </p>
                ) : (
                  <ul key={i} className="list-disc pl-6 space-y-2 mb-3">
                    {block.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SalesTerms;
