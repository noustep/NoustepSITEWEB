import { ArrowLeft, UserCircle, BookOpen, Target, Heart, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import linelleFounderIllustration from "@/assets/linelle-founder-illustration.png";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background border-b">
        <div className="flex items-center justify-between p-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="text-foreground">
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <h1 className="text-lg font-semibold">{t("apropos.title")}</h1>
          <div className="w-10"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 max-w-3xl mx-auto">
        <div className="prose prose-sm max-w-none text-base text-muted-foreground">
          <div>
            <h2 className="font-semibold text-foreground text-xl mb-4 flex items-center gap-3">
              <UserCircle className="w-6 h-6 text-primary" />
              {t("about.whoIsBehind")}
            </h2>
            <div className="flex flex-col md:flex-row md:items-start gap-4 mb-4">
              <img
                src={linelleFounderIllustration}
                alt="Linelle Tropnas"
                className="w-32 h-32 md:w-56 md:h-56 rounded-lg object-cover flex-shrink-0 mx-auto md:mx-0"
              />
              <div className="space-y-3">
                <p>{t("about.founderIntro")}</p>
                <p>{t("about.founderTeam")}</p>
                <p>
                  <a
                    href="https://www.linkedin.com/in/linelletropnas/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link-green underline"
                  >
                    {t("about.linkedin")}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <h2 className="font-semibold text-foreground text-xl mt-20 mb-3 flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-primary" />
            {t("about.ourStory")}
          </h2>
          <p className="mb-3">{t("about.storyPara1")}</p>
          <p className="mb-12">{t("about.storyPara2")}</p>

          <h2 className="font-semibold text-foreground text-xl mt-20 mb-3 flex items-center gap-3">
            <Target className="w-6 h-6 text-primary" />
            {t("about.ourMission")}
          </h2>
          <p className="mb-3">{t("about.missionPara1")}</p>
          <p className="mb-3">
            <strong className="text-foreground">{t("about.missionTravelers")}</strong> {t("about.missionTravelersText")}
          </p>
          <p className="mb-12">
            <strong className="text-foreground">{t("about.missionStations")}</strong> {t("about.missionStationsText")}
          </p>

          <h2 className="font-semibold text-foreground text-xl mt-20 mb-3 flex items-center gap-3">
            <Heart className="w-6 h-6 text-primary" />
            {t("about.ourValues")}
          </h2>
          <ul className="list-disc list-inside space-y-2 mb-12">
            <li>
              <strong className="text-foreground">{t("about.valueHelp")}</strong> {t("about.valueHelpText")}
            </li>
            <li>
              <strong className="text-foreground">{t("about.valueKindness")}</strong> {t("about.valueKindnessText")}
            </li>
            <li>
              <strong className="text-foreground">{t("about.valuePrivacy")}</strong> {t("about.valuePrivacyText")}
            </li>
            <li>
              <strong className="text-foreground">{t("about.valueImpact")}</strong> {t("about.valueImpactText")}
            </li>
          </ul>

          <h2 className="font-semibold text-foreground text-xl mt-20 mb-3 flex items-center gap-3">
            <Rocket className="w-6 h-6 text-primary" />
            {t("about.andNow")}
          </h2>
          <div className="space-y-2">
            <p>
              <strong className="text-foreground">{t("about.travelers")}</strong> {t("about.travelersText")}{" "}
              <a
                href="https://noustep.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link-green underline"
              >
                noustep.com
              </a>
            </p>
            <p>
              <strong className="text-foreground">{t("about.stations")}</strong> {t("about.stationsText")}{" "}
              <a href="mailto:linelle@noustep.com" className="text-link-green underline">
                linelle@noustep.com
              </a>
            </p>
            <p>
              <strong className="text-foreground">{t("about.shops")}</strong> {t("about.shopsText")}{" "}
              <a href="mailto:linelle@noustep.com" className="text-link-green underline">
                linelle@noustep.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
