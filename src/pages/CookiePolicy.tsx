import { Button } from "@/components/ui/button";
import { ArrowLeft, Cookie, Layers, Table as TableIcon, Settings, Shield, RefreshCw, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// Bouton unifié de traduction pour les pages légales
import { LanguageToggleButton } from "@/components/LanguageToggleButton";

const CookiePolicy = () => {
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
        <h1 className="text-2xl font-bold text-black mb-6 font-baloo">{t("cookies.title")}</h1>

        <div className="prose prose-sm max-w-none text-black font-baloo space-y-6">
          <p className="text-sm text-muted-foreground">
            {t("cookies.lastUpdate")}:{" "}
            {new Date().toLocaleDateString(language === "it" ? "it-IT" : language === "fr" ? "fr-FR" : "en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>

          {/* Section 1 */}
          <section>
            <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
              <Cookie className="w-6 h-6 text-primary" />
              {t("cookies.section1.title")}
            </h2>
            <p>{t("cookies.section1.para1")}</p>
            <p className="mt-2">{t("cookies.section1.para2")}</p>
            <p className="mt-2">{t("cookies.section1.para3")}</p>
            <p className="mt-2">
              {t("cookies.section1.para4")}{" "}
              <a
                href="http://www.allaboutcookies.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link-green underline"
              >
                http://www.allaboutcookies.org
              </a>
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
              <Layers className="w-6 h-6 text-primary" />
              {t("cookies.section2.title")}
            </h2>
            <p>{t("cookies.section2.intro")}</p>

            <div className="mt-4">
              <h3 className="text-lg font-semibold text-black mb-2">{t("cookies.section2.lifetime.title")}</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>
                  <strong>{t("cookies.section2.lifetime.session")}</strong>:{" "}
                  {t("cookies.section2.lifetime.sessionDesc")}
                </li>
                <li>
                  <strong>{t("cookies.section2.lifetime.persistent")}</strong>:{" "}
                  {t("cookies.section2.lifetime.persistentDesc")}
                </li>
              </ul>
            </div>

            <div className="mt-4">
              <h3 className="text-lg font-semibold text-black mb-2">{t("cookies.section2.categories")}</h3>

              <div className="mt-3">
                <h4 className="font-semibold text-black">{t("cookies.section2.necessary.title")}</h4>
                <p className="mt-1">{t("cookies.section2.necessary.intro")}</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>{t("cookies.section2.necessary.item1")}</li>
                  <li>{t("cookies.section2.necessary.item2")}</li>
                  <li>{t("cookies.section2.necessary.item3")}</li>
                  <li>{t("cookies.section2.necessary.item4")}</li>
                  <li>{t("cookies.section2.necessary.item5")}</li>
                </ul>
                <p className="mt-2 text-sm text-muted-foreground italic">{t("cookies.section2.necessary.note")}</p>
              </div>

              <div className="mt-4">
                <h4 className="font-semibold text-black">{t("cookies.section2.analytics.title")}</h4>
                <p className="mt-1">{t("cookies.section2.analytics.intro")}</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>{t("cookies.section2.analytics.item1")}</li>
                  <li>{t("cookies.section2.analytics.item2")}</li>
                  <li>{t("cookies.section2.analytics.item3")}</li>
                  <li>{t("cookies.section2.analytics.item4")}</li>
                  <li>{t("cookies.section2.analytics.item5")}</li>
                </ul>
                <p className="mt-2 text-sm text-muted-foreground italic">{t("cookies.section2.analytics.note")}</p>
              </div>

              <div className="mt-4">
                <h4 className="font-semibold text-black">{t("cookies.section2.advertising.title")}</h4>
                <p className="mt-1">{t("cookies.section2.advertising.intro")}</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>{t("cookies.section2.advertising.item1")}</li>
                  <li>{t("cookies.section2.advertising.item2")}</li>
                  <li>{t("cookies.section2.advertising.item3")}</li>
                  <li>{t("cookies.section2.advertising.item4")}</li>
                </ul>
                <p className="mt-2 text-sm text-muted-foreground italic">{t("cookies.section2.advertising.note")}</p>
              </div>
            </div>
          </section>

          {/* Section 3 - Tableau des cookies */}
          <section>
            <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
              <TableIcon className="w-6 h-6 text-primary" />
              {t("cookies.section3.title")}
            </h2>

            <div className="mt-4">
              <h3 className="text-lg font-semibold text-black mb-3">{t("cookies.section3.necessaryTitle")}</h3>
              <div className="overflow-x-auto rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-semibold">{t("cookies.table.name")}</TableHead>
                      <TableHead className="font-semibold">{t("cookies.table.issuer")}</TableHead>
                      <TableHead className="font-semibold">{t("cookies.table.purpose")}</TableHead>
                      <TableHead className="font-semibold">{t("cookies.table.duration")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-mono text-sm">sb-*-auth-token</TableCell>
                      <TableCell>Supabase (Noustep)</TableCell>
                      <TableCell>{t("cookies.necessary.authToken")}</TableCell>
                      <TableCell>{t("cookies.necessary.authTokenDuration")}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-mono text-sm">sb-*-auth-token-code-verifier</TableCell>
                      <TableCell>Supabase (Noustep)</TableCell>
                      <TableCell>{t("cookies.necessary.codeVerifier")}</TableCell>
                      <TableCell>{t("cookies.necessary.codeVerifierDuration")}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-mono text-sm">fcm_token</TableCell>
                      <TableCell>Firebase Cloud Messaging</TableCell>
                      <TableCell>{t("cookies.necessary.fcmToken")}</TableCell>
                      <TableCell>{t("cookies.necessary.fcmTokenDuration")}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-mono text-sm">language_preference</TableCell>
                      <TableCell>Noustep</TableCell>
                      <TableCell>{t("cookies.necessary.languagePref")}</TableCell>
                      <TableCell>{t("cookies.necessary.languagePrefDuration")}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold text-black mb-3">{t("cookies.section3.analyticsTitle")}</h3>
              <div className="overflow-x-auto rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-semibold">{t("cookies.table.name")}</TableHead>
                      <TableHead className="font-semibold">{t("cookies.table.issuer")}</TableHead>
                      <TableHead className="font-semibold">{t("cookies.table.purpose")}</TableHead>
                      <TableHead className="font-semibold">{t("cookies.table.duration")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-mono text-sm">_clck</TableCell>
                      <TableCell>Microsoft Clarity</TableCell>
                      <TableCell>{t("cookies.analytics.clck")}</TableCell>
                      <TableCell>{t("cookies.analytics.clckDuration")}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-mono text-sm">_clsk</TableCell>
                      <TableCell>Microsoft Clarity</TableCell>
                      <TableCell>{t("cookies.analytics.clsk")}</TableCell>
                      <TableCell>{t("cookies.analytics.clskDuration")}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-mono text-sm">CLID</TableCell>
                      <TableCell>Microsoft Clarity</TableCell>
                      <TableCell>{t("cookies.analytics.clid")}</TableCell>
                      <TableCell>{t("cookies.analytics.clidDuration")}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-mono text-sm">ANONCHK</TableCell>
                      <TableCell>Microsoft Clarity</TableCell>
                      <TableCell>{t("cookies.analytics.anonchk")}</TableCell>
                      <TableCell>{t("cookies.analytics.anonchkDuration")}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-mono text-sm">MR</TableCell>
                      <TableCell>Microsoft Clarity</TableCell>
                      <TableCell>{t("cookies.analytics.mr")}</TableCell>
                      <TableCell>{t("cookies.analytics.mrDuration")}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-mono text-sm">MUID</TableCell>
                      <TableCell>Microsoft Clarity</TableCell>
                      <TableCell>{t("cookies.analytics.muid")}</TableCell>
                      <TableCell>{t("cookies.analytics.muidDuration")}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-mono text-sm">SM</TableCell>
                      <TableCell>Microsoft Clarity</TableCell>
                      <TableCell>{t("cookies.analytics.sm")}</TableCell>
                      <TableCell>{t("cookies.analytics.smDuration")}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                <strong>{t("cookies.section3.clarityNote")}</strong> {t("cookies.section3.clarityText")}{" "}
                <a
                  href={
                    language === "fr"
                      ? "https://privacy.microsoft.com/fr-fr/privacystatement"
                      : language === "it" ? "https://privacy.microsoft.com/it-it/privacystatement" : "https://privacy.microsoft.com/en-us/privacystatement"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link-green underline"
                >
                  {t("cookies.section3.clarityLink")}
                </a>
              </p>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold text-black mb-3">{t("cookies.section3.advertisingTitle")}</h3>
              <div className="overflow-x-auto rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-semibold">{t("cookies.table.name")}</TableHead>
                      <TableHead className="font-semibold">{t("cookies.table.issuer")}</TableHead>
                      <TableHead className="font-semibold">{t("cookies.table.purpose")}</TableHead>
                      <TableHead className="font-semibold">{t("cookies.table.duration")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-mono text-sm">IDE</TableCell>
                      <TableCell>Google (AdMob)</TableCell>
                      <TableCell>{t("cookies.advertising.ide")}</TableCell>
                      <TableCell>{t("cookies.advertising.ideDuration")}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-mono text-sm">DSID</TableCell>
                      <TableCell>Google (AdMob)</TableCell>
                      <TableCell>{t("cookies.advertising.dsid")}</TableCell>
                      <TableCell>{t("cookies.advertising.dsidDuration")}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-mono text-sm">NID</TableCell>
                      <TableCell>Google (AdMob)</TableCell>
                      <TableCell>{t("cookies.advertising.nid")}</TableCell>
                      <TableCell>{t("cookies.advertising.nidDuration")}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-mono text-sm">CONSENT</TableCell>
                      <TableCell>Google (AdMob)</TableCell>
                      <TableCell>{t("cookies.advertising.consent")}</TableCell>
                      <TableCell>{t("cookies.advertising.consentDuration")}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-mono text-sm">1P_JAR</TableCell>
                      <TableCell>Google (AdMob)</TableCell>
                      <TableCell>{t("cookies.advertising.1pjar")}</TableCell>
                      <TableCell>{t("cookies.advertising.1pjarDuration")}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                <strong>{t("cookies.section3.admobNote")}</strong> {t("cookies.section3.admobText")}{" "}
                <a
                  href={
                    language === "fr"
                      ? "https://policies.google.com/privacy?hl=fr"
                      : language === "it" ? "https://policies.google.com/privacy?hl=it" : "https://policies.google.com/privacy?hl=en"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link-green underline"
                >
                  {t("cookies.section3.admobLink")}
                </a>
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
              <Settings className="w-6 h-6 text-primary" />
              {t("cookies.section4.title")}
            </h2>

            <div className="mt-4">
              <h3 className="text-lg font-semibold text-black mb-2">{t("cookies.section4.browserTitle")}</h3>
              <p>{t("cookies.section4.browserIntro")}</p>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>
                  <strong>Google Chrome</strong>:{" "}
                  <a
                    href="https://support.google.com/chrome/answer/95647?hl=fr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link-green underline"
                  >
                    {t("cookies.section4.guide")}
                  </a>
                </li>
                <li>
                  <strong>Mozilla Firefox</strong>:{" "}
                  <a
                    href="https://support.mozilla.org/fr/kb/activer-desactiver-cookies-preferences"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link-green underline"
                  >
                    {t("cookies.section4.guide")}
                  </a>
                </li>
                <li>
                  <strong>Safari (macOS/iOS)</strong>:{" "}
                  <a
                    href="https://support.apple.com/fr-fr/guide/safari/sfri11471/mac"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link-green underline"
                  >
                    {t("cookies.section4.guide")}
                  </a>
                </li>
                <li>
                  <strong>Microsoft Edge</strong>:{" "}
                  <a
                    href="https://support.microsoft.com/fr-fr/microsoft-edge/supprimer-les-cookies-dans-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link-green underline"
                  >
                    {t("cookies.section4.guide")}
                  </a>
                </li>
                <li>
                  <strong>Internet Explorer</strong>:{" "}
                  <a
                    href="https://support.microsoft.com/fr-fr/help/17442/windows-internet-explorer-delete-manage-cookies"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link-green underline"
                  >
                    {t("cookies.section4.guide")}
                  </a>
                </li>
              </ul>
            </div>

            <div className="mt-4">
              <h3 className="text-lg font-semibold text-black mb-2">{t("cookies.section4.oppositionTitle")}</h3>
              <p>{t("cookies.section4.oppositionIntro")}</p>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>{t("cookies.section4.oppositionItem1")}</li>
                <li>{t("cookies.section4.oppositionItem2")}</li>
                <li>{t("cookies.section4.oppositionItem3")}</li>
                <li>{t("cookies.section4.oppositionItem4")}</li>
              </ul>
            </div>

            <div className="mt-4 p-4 bg-muted rounded-lg">
              <p className="text-sm">
                <strong>⚠️ {t("cookies.section4.warning")}</strong> {t("cookies.section4.warningText")}
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
              <Shield className="w-6 h-6 text-primary" />
              {t("cookies.section5.title")}
            </h2>
            <p>{t("cookies.section5.intro")}</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>
                <strong>{t("cookies.section5.right1")}</strong>: {t("cookies.section5.right1Desc")}
              </li>
              <li>
                <strong>{t("cookies.section5.right2")}</strong>: {t("cookies.section5.right2Desc")}
              </li>
              <li>
                <strong>{t("cookies.section5.right3")}</strong>: {t("cookies.section5.right3Desc")}
              </li>
              <li>
                <strong>{t("cookies.section5.right4")}</strong>: {t("cookies.section5.right4Desc")}
              </li>
              <li>
                <strong>{t("cookies.section5.right5")}</strong>: {t("cookies.section5.right5Desc")}
              </li>
              <li>
                <strong>{t("cookies.section5.right6")}</strong>: {t("cookies.section5.right6Desc")}
              </li>
              <li>
                <strong>{t("cookies.section5.right7")}</strong>: {t("cookies.section5.right7Desc")}
              </li>
            </ul>

            <p className="mt-4">{t("cookies.section5.contactIntro")}</p>
            <ul className="list-disc pl-6 mt-2">
              <li>
                {t("cookies.section5.contactEmail")}{" "}
                <a href="mailto:support@noustep.com" className="text-link-green underline">
                  support@noustep.com
                </a>
              </li>
              <li>{t("cookies.section5.contactMail")}</li>
            </ul>

            <p className="mt-4">
              {t("cookies.section5.cnil")}{" "}
              <a
                href="https://www.cnil.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link-green underline"
              >
                www.cnil.fr
              </a>
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
              <RefreshCw className="w-6 h-6 text-primary" />
              {t("cookies.section6.title")}
            </h2>
            <p>{t("cookies.section6.para1")}</p>
            <p className="mt-2">{t("cookies.section6.para2")}</p>
            <p className="mt-2">{t("cookies.section6.para3")}</p>

            <div className="mt-6">
              <Button
                onClick={() => {
                  localStorage.removeItem("noustep_cookie_consent");
                  window.location.reload();
                }}
                className="bg-[#00cd90] hover:bg-[#00b57f] text-black font-semibold"
              >
                {t("cookies.section6.managePreferences")}
              </Button>
            </div>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-xl font-semibold text-black mt-20 mb-4 flex items-center gap-3">
              <Mail className="w-6 h-6 text-primary" />
              {t("cookies.section7.title")}
            </h2>
            <p>{t("cookies.section7.intro")}</p>
            <div className="mt-3 p-4 bg-muted rounded-lg">
              <p className="font-semibold">NOUSTEP</p>
              <p>9 allée Charles Grosperrin</p>
              <p>93300 AUBERVILLIERS</p>
              <p className="mt-2">
                {t("cookies.section7.email")}{" "}
                <a href="mailto:support@noustep.com" className="text-link-green underline">
                  support@noustep.com
                </a>
              </p>
              <p>SIRET: 943 693 002</p>
            </div>
          </section>

          <div className="mt-8 p-4 bg-muted rounded-lg text-sm">
            <p className="font-semibold mb-2">📋 {t("cookies.summary.title")}</p>
            <p>{t("cookies.summary.text")}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;
