import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, Globe, Shield, Cookie, Users, ScrollText, Copyright, AlertCircle, Ban, RefreshCw, Scale, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
// Bouton unifié de traduction pour les pages légales
import { LanguageToggleButton } from "@/components/LanguageToggleButton";

const TermsOfService = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header avec bouton retour et bouton de traduction */}
      <div className="p-4 flex justify-between items-center">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(-1)}
          className="text-black hover:bg-transparent"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        {/* Bouton unifié de traduction FR/EN */}
        <LanguageToggleButton variant="light" />
      </div>
      
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-black mb-6 font-baloo">
          {t('termsTitle')}
        </h1>
        
        <div className="prose prose-sm max-w-none text-black font-baloo">
          <p className="mb-6">
            {t('termsIntro1')} <a href="https://noustep.com/" className="text-primary hover:underline">noustep.com</a>.
          </p>
          
          <p className="mb-12">{t('termsIntro2')}</p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <FileText className="w-6 h-6 text-primary" />
            {t('termsArticle1Title')}
          </h2>
          <p className="mb-4">{t('termsArticle1Text1')}</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>{t('termsArticle1Li1')}</li>
            <li>{t('termsArticle1Li2')}</li>
            <li>{t('termsArticle1Li3')}</li>
          </ul>
          <p className="mb-12">{t('termsArticle1Text2')}</p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <Globe className="w-6 h-6 text-primary" />
            {t('termsArticle2Title')}
          </h2>
          <p className="mb-4">{t('termsArticle2Text1')}</p>
          <p className="mb-4">{t('termsArticle2Text2')}</p>
          <p className="mb-4">{t('termsArticle2Text3')}</p>
          <p className="mb-12">{t('termsArticle2Text4')}</p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <Shield className="w-6 h-6 text-primary" />
            {t('termsArticle3Title')}
          </h2>
          <p className="mb-4">{t('termsArticle3Text1')}</p>
          <p className="mb-4">{t('termsArticle3Text2')}</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>{t('termsArticle3Li1')}</li>
            <li>{t('termsArticle3Li2')}</li>
          </ul>
          <p className="mb-4">{t('termsArticle3Text3')}</p>
          <p className="mb-12">{t('termsArticle3Text4')} <a href="mailto:support@noustep.com" className="text-primary hover:underline">support@noustep.com</a></p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <Cookie className="w-6 h-6 text-primary" />
            {t('termsArticle4Title')}
          </h2>
          <p className="mb-4">{t('termsArticle4Text1')}</p>
          <p className="mb-4">{t('termsArticle4Text2')} <a href="/cookie-policy" className="text-primary hover:underline">{t('termsCookiePolicy')}</a>.</p>
          <p className="mb-12">{t('termsArticle4Text3')}</p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <Users className="w-6 h-6 text-primary" />
            {t('termsArticle5Title')}
          </h2>
          <p className="mb-4">{t('termsArticle5Text1')}</p>
          <p className="mb-4">{t('termsArticle5Text2')}</p>
          <p className="mb-12">{t('termsArticle5Text3')}</p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <ScrollText className="w-6 h-6 text-primary" />
            {t('termsArticle6Title')}
          </h2>
          <p className="mb-4">{t('termsArticle6Text1')}</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>{t('termsArticle6Li1')}</li>
            <li>{t('termsArticle6Li2')}</li>
            <li>{t('termsArticle6Li3')}</li>
            <li>{t('termsArticle6Li4')}</li>
            <li>{t('termsArticle6Li5')}</li>
            <li>{t('termsArticle6Li6')}</li>
            <li>{t('termsArticle6Li7')}</li>
            <li>{t('termsArticle6Li8')}</li>
          </ul>
          <p className="mb-12">{t('termsArticle6Text2')}</p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <Copyright className="w-6 h-6 text-primary" />
            {t('termsArticle7Title')}
          </h2>
          <p className="mb-4">{t('termsArticle7Text1')}</p>
          <p className="mb-4">{t('termsArticle7Text2')}</p>
          <p className="mb-12">{t('termsArticle7Text3')}</p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-primary" />
            {t('termsArticle8Title')}
          </h2>
          <p className="mb-4">{t('termsArticle8Text1')}</p>
          <p className="mb-4">{t('termsArticle8Text2')}</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>{t('termsArticle8Li1')}</li>
            <li>{t('termsArticle8Li2')}</li>
            <li>{t('termsArticle8Li3')}</li>
          </ul>
          <p className="mb-4">{t('termsArticle8Text3')}</p>
          <p className="mb-4">{t('termsArticle8Text4')}</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>{t('termsArticle8Li4')}</li>
            <li>{t('termsArticle8Li5')}</li>
            <li>{t('termsArticle8Li6')}</li>
            <li>{t('termsArticle8Li7')}</li>
          </ul>
          <p className="mb-12">{t('termsArticle8Text5')}</p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <Ban className="w-6 h-6 text-primary" />
            {t('termsArticle9Title')}
          </h2>
          <p className="mb-4">{t('termsArticle9Text1')}</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>{t('termsArticle9Li1')}</li>
            <li>{t('termsArticle9Li2')}</li>
            <li>{t('termsArticle9Li3')}</li>
          </ul>
          <p className="mb-12">{t('termsArticle9Text2')} <a href="mailto:support@noustep.com" className="text-primary hover:underline">support@noustep.com</a>.</p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <RefreshCw className="w-6 h-6 text-primary" />
            {t('termsArticle10Title')}
          </h2>
          <p className="mb-4">{t('termsArticle10Text1')}</p>
          <p className="mb-12">{t('termsArticle10Text2')}</p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <Scale className="w-6 h-6 text-primary" />
            {t('termsArticle11Title')}
          </h2>
          <p className="mb-4">{t('termsArticle11Text1')}</p>
          <p className="mb-12">{t('termsArticle11Text2')}</p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
            <Mail className="w-6 h-6 text-primary" />
            {t('termsArticle12Title')}
          </h2>
          <p className="mb-4">{t('termsArticle12Text1')}</p>
          <p><strong>{t('termsCompanyName')}</strong><br />
          {t('termsCompanyAddress1')}<br />
          {t('termsCompanyAddress2')}<br />
          {t('termsCompanyEmail')} <a href="mailto:support@noustep.com" className="text-primary hover:underline">support@noustep.com</a></p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;