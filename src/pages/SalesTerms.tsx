import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, Euro, RotateCcw, ShieldCheck, AlertTriangle, Globe, Scale, Mail, Smartphone, Database } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageToggleButton } from "@/components/LanguageToggleButton";

const SalesTerms = () => {
  const navigate = useNavigate();
  const { t, language } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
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
        <h1 className="text-2xl font-bold text-black mb-6 font-baloo">
          {t('salesTermsTitle')}
        </h1>
        
        <div className="prose prose-sm max-w-none text-black font-baloo">
          <p className="mb-6">{t('salesTermsLastUpdate')} : {new Date().toLocaleDateString(language === "it" ? "it-IT" : language === "fr" ? "fr-FR" : "en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
          <p className="mb-12">{t('salesTermsIntro')}</p>

          {/* Article 1 – Définitions */}
          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <FileText className="w-6 h-6 text-primary" />
            {t('salesTermsArt1Title')}
          </h2>
          <p className="mb-3">{t('salesTermsArt1Intro')}</p>
          <ul className="list-disc pl-6 space-y-2 mb-12">
            <li><strong>{t('salesTermsArt1DefSite')}</strong></li>
            <li><strong>{t('salesTermsArt1DefUser')}</strong></li>
            <li><strong>{t('salesTermsArt1DefFreeVersion')}</strong></li>
            <li><strong>{t('salesTermsArt1DefPremium')}</strong></li>
            <li><strong>{t('salesTermsArt1DefCGV')}</strong></li>
            <li><strong>{t('salesTermsArt1DefEditor')}</strong></li>
          </ul>

          {/* Article 2 – Description des Services */}
          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <Globe className="w-6 h-6 text-primary" />
            {t('salesTermsArt2Title')}
          </h2>
          <p className="mb-4">{t('salesTermsArt2Intro')}</p>

          <h3 className="text-lg font-semibold mt-6 mb-2">{t('salesTermsArt2FreeTitle')}</h3>
          <p className="mb-3">{t('salesTermsArt2FreeIntro')}</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>{t('salesTermsArt2Free1')}</li>
            <li>{t('salesTermsArt2Free2')}</li>
            <li>{t('salesTermsArt2Free3')}</li>
            <li>{t('salesTermsArt2Free4')}</li>
          </ul>
          <p className="mb-6">{t('salesTermsArt2FreeRestriction')}</p>

          <h3 className="text-lg font-semibold mt-6 mb-2">{t('salesTermsArt2PremiumTitle')}</h3>
          <p className="mb-3">{t('salesTermsArt2PremiumIntro')}</p>
          <ul className="list-disc pl-6 space-y-2 mb-12">
            <li>{t('salesTermsArt2Premium1')}</li>
            <li>{t('salesTermsArt2Premium2')}</li>
            <li>{t('salesTermsArt2Premium3')}</li>
          </ul>

          {/* Article 3 – Prix et Modalités de Paiement */}
          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <Euro className="w-6 h-6 text-primary" />
            {t('salesTermsArt3Title')}
          </h2>

          <h3 className="text-lg font-semibold mt-6 mb-2">{t('salesTermsArt3OffersTitle')}</h3>
          <p className="mb-3">{t('salesTermsArt3OffersIntro')}</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>{t('salesTermsArt3Offer1')}</li>
            <li>{t('salesTermsArt3Offer2')}</li>
            <li>{t('salesTermsArt3Offer3')}</li>
          </ul>

          <h3 className="text-lg font-semibold mt-6 mb-2">{t('salesTermsArt3PricesTitle')}</h3>
          <p className="mb-4">{t('salesTermsArt3PricesPara')}</p>

          <h3 className="text-lg font-semibold mt-6 mb-2">{t('salesTermsArt3PaymentTitle')}</h3>
          <p className="mb-4">{t('salesTermsArt3PaymentPara')}</p>

          <h3 className="text-lg font-semibold mt-6 mb-2">{t('salesTermsArt3RenewalTitle')}</h3>
          <p className="mb-12">{t('salesTermsArt3RenewalPara')}</p>

          {/* Article 4 – Rétractation et Annulation */}
          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <RotateCcw className="w-6 h-6 text-primary" />
            {t('salesTermsArt4Title')}
          </h2>

          <h3 className="text-lg font-semibold mt-6 mb-2">{t('salesTermsArt4WithdrawalTitle')}</h3>
          <p className="mb-4">{t('salesTermsArt4WithdrawalPara1')}</p>
          <p className="mb-4">{t('salesTermsArt4WithdrawalPara2')}</p>

          <h3 className="text-lg font-semibold mt-6 mb-2">{t('salesTermsArt4RefundTitle')}</h3>
          <p className="mb-12">{t('salesTermsArt4RefundPara')}</p>

          {/* Article 5 – Responsabilité */}
          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-primary" />
            {t('salesTermsArt5Title')}
          </h2>
          <p className="mb-3">{t('salesTermsArt5Para1')}</p>
          <p className="mb-3">{t('salesTermsArt5Para2')}</p>
          <ul className="list-disc pl-6 space-y-2 mb-12">
            <li>{t('salesTermsArt5Li1')}</li>
            <li>{t('salesTermsArt5Li2')}</li>
            <li>{t('salesTermsArt5Li3')}</li>
          </ul>

          {/* Article 6 – Données Personnelles (RGPD) */}
          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <Database className="w-6 h-6 text-primary" />
            {t('salesTermsArt6Title')}
          </h2>
          <p className="mb-4">{t('salesTermsArt6Intro')}</p>

          <h3 className="text-lg font-semibold mt-6 mb-2">{t('salesTermsArt6DataTitle')}</h3>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>{t('salesTermsArt6Data1')}</li>
            <li>{t('salesTermsArt6Data2')}</li>
            <li>{t('salesTermsArt6Data3')}</li>
            <li>{t('salesTermsArt6Data4')}</li>
          </ul>

          <h3 className="text-lg font-semibold mt-6 mb-2">{t('salesTermsArt6PurposeTitle')}</h3>
          <ul className="list-disc pl-6 space-y-2 mb-12">
            <li>{t('salesTermsArt6Purpose1')}</li>
            <li>{t('salesTermsArt6Purpose2')}</li>
            <li>{t('salesTermsArt6Purpose3')}</li>
            <li>{t('salesTermsArt6Purpose4')}</li>
          </ul>

          {/* Article 7 – Disponibilité */}
          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-primary" />
            {t('salesTermsArt7Title')}
          </h2>
          <p className="mb-4">{t('salesTermsArt7Para1')}</p>
          <p className="mb-12">{t('salesTermsArt7Para2')}</p>

          {/* Article 8 – Propriété intellectuelle */}
          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-primary" />
            {t('salesTermsArt8Title')}
          </h2>
          <p className="mb-4">{t('salesTermsArt8Para1')}</p>
          <p className="mb-12">{t('salesTermsArt8Para2')}</p>

          {/* Article 9 – Suspension/Suppression */}
          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-primary" />
            {t('salesTermsArt9Title')}
          </h2>
          <p className="mb-3">{t('salesTermsArt9Para1')}</p>
          <ul className="list-disc pl-6 space-y-2 mb-12">
            <li>{t('salesTermsArt9Li1')}</li>
            <li>{t('salesTermsArt9Li2')}</li>
            <li>{t('salesTermsArt9Li3')}</li>
          </ul>

          {/* Article 10 – Force majeure */}
          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-primary" />
            {t('salesTermsArt10Title')}
          </h2>
          <p className="mb-12">{t('salesTermsArt10Para')}</p>

          {/* Article 11 – Service client */}
          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <Mail className="w-6 h-6 text-primary" />
            {t('salesTermsArt11Title')}
          </h2>
          <p className="mb-3">{t('salesTermsArt11Para')}</p>
          <p className="mb-12">
            <strong>Email :</strong>{" "}
            <a href="mailto:support@noustep.com" className="text-primary hover:underline">
              support@noustep.com
            </a>
          </p>

          {/* Article 12 – Modification des CGV */}
          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <FileText className="w-6 h-6 text-primary" />
            {t('salesTermsArt12Title')}
          </h2>
          <p className="mb-4">{t('salesTermsArt12Para1')}</p>
          <p className="mb-12">{t('salesTermsArt12Para2')}</p>

          {/* Article 13 – Loi applicable */}
          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <Scale className="w-6 h-6 text-primary" />
            {t('salesTermsArt13Title')}
          </h2>
          <p className="mb-4">{t('salesTermsArt13Para1')}</p>
          <p className="mb-12">{t('salesTermsArt13Para2')}</p>

          {/* Contact */}
          <div className="mt-20 p-4 bg-muted rounded-lg">
            <p className="font-semibold mb-2">{t('salesTermsContact')}</p>
            <p><strong>NOUSTEP</strong></p>
            <p>9 allée Charles Grosperrin</p>
            <p>93300 AUBERVILLIERS</p>
            <p>RCS Bobigny : 943 693 002</p>
            <p>
              Email :{" "}
              <a href="mailto:support@noustep.com" className="text-primary hover:underline">
                support@noustep.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesTerms;
