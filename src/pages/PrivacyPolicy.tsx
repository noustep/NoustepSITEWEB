import { Button } from "@/components/ui/button";
import { ArrowLeft, Building2, Database, Scale, Users, Globe, Clock, ShieldCheck, Cookie, Lock, FileEdit, Gavel, Mail, UserX } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
// Bouton unifié de traduction pour les pages légales
import { LanguageToggleButton } from "@/components/LanguageToggleButton";

const PrivacyPolicy = () => {
  const navigate = useNavigate();
  const { t, language } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header avec bouton retour et bouton de traduction */}
      <div className="p-4 flex justify-between items-center">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="text-black hover:bg-transparent">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        {/* Bouton unifié de traduction FR/EN */}
        <LanguageToggleButton variant="light" />
      </div>

      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-black mb-6 font-baloo">{t('privacy_policy.title')}</h1>

        <div className="prose prose-sm max-w-none text-black font-baloo">
          <p className="text-base text-gray-600">{t('privacy_policy.last_updated')} : {/* [Confidentialité] Date fixe : Google AdMob retiré, contenus partenaires décrits (1er janvier 2027). */}<time dateTime="2027-01-01">{new Intl.DateTimeFormat(language, { year: "numeric", month: "long", day: "numeric" }).format(new Date("2027-01-01T12:00:00"))}</time></p>

          <p>
            {t('privacy_policy.intro1')}
          </p>

          <p>
            {t('privacy_policy.intro2')}
          </p>

          <h2 className="text-xl font-semibold text-black mt-6 mb-3 flex items-center gap-3">
            <Building2 className="text-primary" size={24} />
            {t('privacy_policy.section1.title')}
          </h2>
          <p>
            {t('privacy_policy.section1.text')}
          </p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-3 flex items-center gap-3">
            <Database className="text-primary" size={24} />
            {t('privacy_policy.section2.title')}
          </h2>
          <p>
            {t('privacy_policy.section2.text1')}
          </p>
          <p>
            {t('privacy_policy.section2.text2')}
          </p>
          <p>
            {t('privacy_policy.section2.text3')}
          </p>
          <p>
            {t('privacy_policy.section2.text4')}
          </p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-3 flex items-center gap-3">
            <Scale className="text-primary" size={24} />
            {t('privacy_policy.section3.title')}
          </h2>
          <p>{t('privacy_policy.section3.intro')}</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>{t('privacy_policy.section3.item1')}</strong>{t('privacy_policy.section3.item1text')}
            </li>
            <li>
              <strong>{t('privacy_policy.section3.item2')}</strong>{t('privacy_policy.section3.item2text')}
            </li>
            <li>
              <strong>{t('privacy_policy.section3.item3')}</strong>{t('privacy_policy.section3.item3text')}
            </li>
            <li>
              <strong>{t('privacy_policy.section3.item4')}</strong>{t('privacy_policy.section3.item4text')}
            </li>
            <li>
              <strong>{t('privacy_policy.section3.item5')}</strong>{t('privacy_policy.section3.item5text')}
            </li>
          </ul>

          <h2 className="text-xl font-semibold text-black mt-20 mb-3 flex items-center gap-3">
            <Users className="text-primary" size={24} />
            {t('privacy_policy.section4.title')}
          </h2>
          <p>
            {t('privacy_policy.section4.intro')}
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>{t('privacy_policy.section4.item1')}</li>
            <li>{t('privacy_policy.section4.item2')}</li>
            <li>{t('privacy_policy.section4.item3')}</li>
            <li>{t('privacy_policy.section4.item4')}</li>
            <li>{t('privacy_policy.section4.item6')}</li>
          </ul>
          <p>{t('privacy_policy.section4.note')}</p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-3 flex items-center gap-3">
            <Globe className="text-primary" size={24} />
            {t('privacy_policy.section5.title')}
          </h2>
          <p>
            {t('privacy_policy.section5.text1')}
          </p>
          <p>
            {t('privacy_policy.section5.text2')}{" "}
            <a href="mailto:support@noustep.com" className="font-semibold underline" style={{ color: '#0B835D' }}>
              support@noustep.com
            </a>.
          </p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-3 flex items-center gap-3">
            <Clock className="text-primary" size={24} />
            {t('privacy_policy.section6.title')}
          </h2>
          <p>
            {t('privacy_policy.section6.intro')}
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>{t('privacy_policy.section6.item1')}</strong>{t('privacy_policy.section6.item1text')}
            </li>
            <li>
              <strong>{t('privacy_policy.section6.item2')}</strong>{t('privacy_policy.section6.item2text')}
            </li>
            <li>
              <strong>{t('privacy_policy.section6.item3')}</strong>{t('privacy_policy.section6.item3text')}
            </li>
            <li>
              <strong>{t('privacy_policy.section6.item4')}</strong>{t('privacy_policy.section6.item4text')}
            </li>
            <li>
              <strong>{t('privacy_policy.section6.item5')}</strong>{t('privacy_policy.section6.item5text')}
            </li>
            {/* [Confidentialité] Durée de conservation de la mesure des contenus partenaires (validée le 1er janvier 2027). */}
            <li>
              <strong>{t('privacy_policy.section6.item6')}</strong>{t('privacy_policy.section6.item6text')}
            </li>
          </ul>
          <p className="mb-12">
            {t('privacy_policy.section6.outro')}
          </p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-3 flex items-center gap-3">
            <ShieldCheck className="text-primary" size={24} />
            {t('privacy_policy.section7.title')}
          </h2>
          <p>
            {t('privacy_policy.section7.intro')}
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>{t('privacy_policy.section7.item1')}</strong>{t('privacy_policy.section7.item1text')}
            </li>
            <li>
              <strong>{t('privacy_policy.section7.item2')}</strong>{t('privacy_policy.section7.item2text')}
            </li>
            <li>
              <strong>{t('privacy_policy.section7.item3')}</strong>{t('privacy_policy.section7.item3text')}
            </li>
            <li>
              <strong>{t('privacy_policy.section7.item4')}</strong>{t('privacy_policy.section7.item4text')}
            </li>
            <li>
              <strong>{t('privacy_policy.section7.item5')}</strong>{t('privacy_policy.section7.item5text')}
            </li>
            <li>
              <strong>{t('privacy_policy.section7.item6')}</strong>{t('privacy_policy.section7.item6text')}
            </li>
            <li>
              <strong>{t('privacy_policy.section7.item7')}</strong>{t('privacy_policy.section7.item7text')}
            </li>
            <li>
              <strong>{t('privacy_policy.section7.item8')}</strong>{t('privacy_policy.section7.item8text')}
            </li>
          </ul>
          <p>
            {t('privacy_policy.section7.text1')}{" "}
            <a href="mailto:support@noustep.com" className="font-semibold underline" style={{ color: '#0B835D' }}>
              support@noustep.com
            </a>
          </p>
          <p>
            {t('privacy_policy.section7.text2')}
          </p>
          <p className="mb-12">
            {t('privacy_policy.section7.text3')}
            <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-primary underline ml-1">
              www.cnil.fr
            </a>
          </p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-3 flex items-center gap-3">
            <Cookie className="text-primary" size={24} />
            {t('privacy_policy.section8.title')}
          </h2>
          <p>
            {t('privacy_policy.section8.text1')}
          </p>
          <p>
            {t('privacy_policy.section8.text2')}
          </p>
          <p>
            {t('privacy_policy.section8.text3')}
          </p>
          <p className="mb-12">
            {t('privacy_policy.section8.text4')}
          </p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-3 flex items-center gap-3">
            <Lock className="text-primary" size={24} />
            {t('privacy_policy.section9.title')}
          </h2>
          <p>
            {t('privacy_policy.section9.text1')}
          </p>
          <p>
            {t('privacy_policy.section9.text2')}
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>{t('privacy_policy.section9.item1')}</li>
            <li>{t('privacy_policy.section9.item2')}</li>
            <li>{t('privacy_policy.section9.item3')}</li>
            <li>{t('privacy_policy.section9.item4')}</li>
            <li>{t('privacy_policy.section9.item5')}</li>
          </ul>
          <p className="mb-12">
            {t('privacy_policy.section9.text3')}
          </p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-3 flex items-center gap-3">
            <FileEdit className="text-primary" size={24} />
            {t('privacy_policy.section10.title')}
          </h2>
          <p>
            {t('privacy_policy.section10.text1')}
          </p>
          <p>
            {t('privacy_policy.section10.text2')}
          </p>
          <p className="mb-12">
            {t('privacy_policy.section10.text3')}
          </p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-3 flex items-center gap-3">
            <Gavel className="text-primary" size={24} />
            {t('privacy_policy.section11.title')}
          </h2>
          <p>
            {t('privacy_policy.section11.text1')}
          </p>
          <p className="mb-12">
            {t('privacy_policy.section11.text2')}
          </p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-3 flex items-center gap-3">
            <Mail className="text-primary" size={24} />
            {t('privacy_policy.section12.title')}
          </h2>
          <p>
            {t('privacy_policy.section12.text1')}
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              {t('privacy_policy.section12.email')}{" "}
              <a href="mailto:support@noustep.com" className="font-semibold underline" style={{ color: '#0B835D' }}>
                support@noustep.com
              </a>
            </li>
            <li>{t('privacy_policy.section12.address')}</li>
          </ul>
          <p className="mb-12">
            {t('privacy_policy.section12.text2')}
          </p>

          <h2 className="text-xl font-semibold text-black mt-20 mb-3 flex items-center gap-3">
            <UserX className="text-primary" size={24} />
            {t('privacy_policy.section13.title')}
          </h2>
          <p>
            {t('privacy_policy.section13.text1')}
          </p>
          <div className="mt-4 mb-12">
            <Button 
              variant="destructive" 
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={() => navigate('/delete-account')}
            >
              {t('privacy_policy.section13.deleteButton')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
