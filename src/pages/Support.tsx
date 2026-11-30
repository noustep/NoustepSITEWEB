import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronDown, ChevronUp, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageToggleButton } from "@/components/LanguageToggleButton";
import noustepLogo from "@/assets/noustep-logo.svg";

const Support = () => {
  const { language } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems = [
    {
      questionFr: "Les données de vols sont-elles à jour (retard, annulation, porte d'embarquement) ?",
      questionEn:
        language === "it"
          ? "I dati relativi ai voli sono aggiornati (ritardi, cancellazioni, gate di imbarco)?"
          : "Is the flight information up to date (delays, cancellations, boarding gate)?",
      questionEs: "¿Están actualizados los datos de los vuelos (retrasos, cancelaciones, puerta de embarque)?",
      questionPt: "Os dados dos voos estão atualizados (atrasos, cancelamentos, porta de embarque)?",
      questionDe: "Sind die Flugdaten aktuell (Verspätung, Annullierung, Flugsteig)?",
      answerFr:
        "Tout à fait ! Avec Noustep, vous pouvez enregistrer votre vol jusqu’à 6 mois à l’avance et consulter des informations clés, comme le terminal de départ. Le jour du vol, votre porte d’embarquement s’affiche et vous êtes informé en temps réel de tout changement d’horaire, de porte ou d’une éventuelle annulation. Pratique pour voyager sereinement !",
      answerEn:
        language === "it"
          ? "Esatto! Con Noustep puoi prenotare il tuo volo con fino a 6 mesi di anticipo e consultare informazioni fondamentali, come il terminal di partenza. Il giorno del volo, viene visualizzato il tuo gate di imbarco e ricevi notifiche in tempo reale su eventuali cambiamenti di orario, di gate o su una possibile cancellazione. Comodo per viaggiare in tutta tranquillità!"
          : "Absolutely! With Noustep, you can book your flight up to 6 months in advance and view key information, such as your departure terminal. On the day of your flight, your boarding gate will be displayed, and you’ll receive real-time updates on any schedule changes, gate changes, or potential cancellations. It’s a convenient way to travel with peace of mind!",
      answerEs:
        "¡Exacto! Con Noustep, puedes reservar tu vuelo con hasta 6 meses de antelación y consultar información clave, como la terminal de salida. El día del vuelo, se muestra tu puerta de embarque y se te informa en tiempo real de cualquier cambio de horario, de puerta o de una posible cancelación. ¡Muy práctico para viajar con tranquilidad!",
      answerPt:
        "Exatamente! Com o Noustep, pode reservar o seu voo com até 6 meses de antecedência e consultar informações essenciais, como o terminal de partida. No dia do voo, o seu portão de embarque é apresentado e é informado em tempo real sobre qualquer alteração de horário, de portão ou de uma eventual cancelamento. É muito prático para viajar com tranquilidade!",
      answerDe:
        "Ganz genau! Mit Noustep können Sie Ihren Flug bis zu 6 Monate im Voraus buchen und wichtige Informationen wie das Abflugterminal einsehen. Am Tag des Fluges wird Ihr Abfluggate angezeigt, und Sie werden in Echtzeit über etwaige Änderungen des Flugplans, des Gates oder eine mögliche Annullierung informiert. Praktisch für eine entspannte Reise!",
    },
    {
      questionFr: "L'application est-elle gratuite ?",
      questionEn: language === "it" ? "L’app è gratuita?" : "Is the app free?",
      questionEs: "¿La aplicación es gratuita?",
      questionPt: "A aplicação é gratuita?",
      questionDe: "Ist die App kostenlos?",
      answerFr:
        "Oui :) Vous pouvez profiter de Noustep gratuitement ! Téléchargez l’application, recherchez vos vols et échangez librement avec les autres voyageurs. Et si vous souhaitez aller plus loin, l’offre Premium vous donne accès à des fonctionnalités supplémentaires, notamment la possibilité de poser vos questions en privé à des agents d’escale et des hôtesses de l’air.",
      answerEn:
        language === "it"
          ? "Sì :) Puoi utilizzare Noustep gratuitamente! Scarica l’app, cerca i tuoi voli e interagisci liberamente con gli altri viaggiatori. E se desideri andare oltre, l’offerta Premium ti dà accesso a funzionalità aggiuntive, tra cui la possibilità di porre domande in privato agli addetti ai servizi di terra e alle assistenti di volo."
          : "Yes :) You can use Noustep for free! Download the app, search for your flights, and chat freely with other travelers. And if you’d like to take it a step further, the Premium plan gives you access to additional features, including the ability to ask ground staff and flight attendants questions privately.",
      answerEs:
        "Sí :) ¡Puedes disfrutar de Noustep de forma gratuita! Descarga la aplicación, busca tus vuelos e interactúa libremente con otros viajeros. Y si quieres ir más allá, la oferta Premium te da acceso a funciones adicionales, como la posibilidad de plantear tus preguntas en privado a los agentes de escala y a las azafatas.",
      answerPt:
        "Sim :) Pode usufruir do Noustep gratuitamente! Descarregue a aplicação, pesquise os seus voos e interaja livremente com outros viajantes. E se quiser ir mais além, a oferta Premium dá-lhe acesso a funcionalidades adicionais, nomeadamente a possibilidade de fazer perguntas em privado a agentes de escala e comissárias de bordo.",
      answerDe:
        "Ja :) Sie können Noustep kostenlos nutzen! Laden Sie die App herunter, suchen Sie nach Ihren Flügen und tauschen Sie sich ungezwungen mit anderen Reisenden aus. Und wenn Sie noch mehr wollen, erhalten Sie mit dem Premium-Angebot Zugang zu zusätzlichen Funktionen, darunter die Möglichkeit, Ihre Fragen privat an Bodenpersonal und Flugbegleiter zu stellen.",
    },
    {
      questionFr: "Dans quels aéroports Noustep est-il disponible ?",
      questionEn:
        language === "it" ? "In quali aeroporti è disponibile Noustep?" : "In which airports is Noustep available?",
      questionEs: "¿En qué aeropuertos está disponible Noustep?",
      questionPt: "Em que aeroportos está disponível o Noustep?",
      questionDe: "Auf welchen Flughäfen ist Noustep erhältlich?",
      answerFr:
        "Noustep est disponible dans plus de 7000 aéroports à travers le monde. La liste des aéroports s'enrichit continuellement.",
      answerEn:
        language === "it"
          ? "Noustep è disponibile in più di 7000 aeroporti in tutto il mondo. L’elenco degli aeroporti è in continua crescita."
          : "Noustep is available in more than 7,000 airports worldwide. The list of airports is continuously growing.",
      answerEs:
        "Noustep está disponible en más de 7000 aeropuertos en todo el mundo. La lista de aeropuertos crece continuamente.",
      answerPt:
        "O Noustep está disponível em mais de 7000 aeroportos em todo o mundo. A lista de aeroportos está a aumentar continuamente.",
      answerDe:
        "Noustep ist in mehr als 7.000 Flughäfen weltweit verfügbar. Die Liste der Flughäfen wird ständig erweitert.",
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const pickQ = (item: (typeof faqItems)[number]) =>
    language === "fr"
      ? item.questionFr
      : language === "es"
        ? item.questionEs
        : language === "pt"
          ? item.questionPt
          : language === "de"
            ? item.questionDe
            : item.questionEn;
  const pickA = (item: (typeof faqItems)[number]) =>
    language === "fr"
      ? item.answerFr
      : language === "es"
        ? item.answerEs
        : language === "pt"
          ? item.answerPt
          : language === "de"
            ? item.answerDe
            : item.answerEn;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>
              {language === "fr"
                ? "Retour"
                : language === "es"
                  ? "Atrás"
                  : language === "pt"
                    ? "Voltar"
                    : language === "de"
                      ? "Zurück"
                      : language === "it"
                        ? "Indietro"
                        : "Back"}
            </span>
          </Link>
          <LanguageToggleButton variant="light" />
        </div>
      </header>

      {/* Content */}
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img src={noustepLogo} alt="Noustep" className="h-14" />
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-center mb-12">
            {language === "fr"
              ? "Questions fréquentes"
              : language === "es"
                ? "Preguntas frecuentes"
                : language === "pt"
                  ? "Perguntas mais frequentes"
                  : language === "de"
                    ? "Häufig gestellte Fragen"
                    : language === "it"
                      ? "Domande frequenti"
                      : "Frequently Asked Questions"}
          </h1>

          {/* FAQ Section */}
          <div className="space-y-4 mb-16">
            {faqItems.map((item, index) => (
              <div key={index} className="border border-border rounded-xl overflow-hidden bg-muted/40">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-muted transition-colors"
                >
                  <span className="font-medium pr-4">{pickQ(item)}</span>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 flex-shrink-0 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-5 h-5 flex-shrink-0 text-muted-foreground" />
                  )}
                </button>
                {openIndex === index && <div className="px-6 pb-4 text-muted-foreground leading-relaxed">{pickA(item)}</div>}
              </div>
            ))}
          </div>

          {/* Contact Section */}
          <div className="text-center border border-border rounded-xl p-8 bg-muted/40">
            <h2 className="text-xl font-semibold mb-4">
              {language === "fr"
                ? "Besoin d'aide avec l'application Noustep ?"
                : language === "es"
                  ? "¿Necesitas ayuda con la aplicación Noustep?"
                  : language === "pt"
                    ? "Precisa de ajuda com a aplicação Noustep?"
                    : language === "de"
                      ? "Brauchen Sie Hilfe mit der Noustep-App?"
                      : language === "it"
                        ? "Hai bisogno di aiuto con l’app Noustep?"
                        : "Need help with the Noustep app?"}
            </h2>
            <p className="text-muted-foreground mb-4">
              {language === "fr"
                ? "Contactez-nous à :"
                : language === "es"
                  ? "Contáctanos en:"
                  : language === "pt"
                    ? "Contactar-nos em:"
                    : language === "de"
                      ? "Kontaktieren Sie uns unter:"
                      : language === "it"
                        ? "Contattaci a:"
                        : "Contact us at:"}
            </p>
            <a
              href="mailto:support@noustep.com"
              className="inline-flex items-center gap-2 text-[#3B82F6] hover:text-[#60A5FA] transition-colors font-medium text-xl"
            >
              <Mail className="w-6 h-6" />
              support@noustep.com
            </a>
            <p className="text-muted-foreground text-sm mt-4">
              {language === "fr"
                ? "Nous vous répondrons dans les meilleurs délais."
                : language === "es"
                  ? "Te responderemos lo antes posible."
                  : language === "pt"
                    ? "Responderemos com a maior brevidade possível."
                    : language === "de"
                      ? "Wir werden so schnell wie möglich antworten."
                      : language === "it"
                        ? "Ti risponderemo il prima possibile."
                        : "We will respond as soon as possible."}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Support;
