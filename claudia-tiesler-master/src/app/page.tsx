import Image from "next/image";
import { Metadata } from "next";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import { Container } from '@/components/ui/Container'

export const metadata: Metadata = {
  title: "Heilpraktikerin Claudia Tiesler - Naturheilverfahren seit 1988",
  description: "Herzlich willkommen in der Heilpraxis von Claudia Tiesler in Furth im Wald. Entdecken Sie ganzheitliche Heilmethoden für Körper und Seele.",
  alternates: {
    canonical: "https://www.koerper-seele-gesundheit.com/",
  },
};

const featuredTherapies = [
  {
    id: 1,
    title: 'Naturheilkunde',
    subtitle: 'Im Vordergrund stehen sehr alte Heilmethoden:',
    description: 'Aderlaß, Injektionen und Infusionen, Neural- und Segmenttherapie, Blutegel-Behandlung',
    icon: <Image src="/images/1. CT-Logo Original.jpg" alt="CT Logo" width={56} height={56} className="object-contain rounded-full" />,
    details: [
      {
        title: "Aderlass und Infusion",
        items: [
          "Aderlass nach Hildegard von Bingen: intensive Leberentgiftung",
          "Volumen-Aderlass: Gefäß- und Organreinigung, Stoffwechselregulation, Blutdruck- und Blutfettsenkung, Regeneration durch Blutneubildung"
        ]
      },
      {
        title: "Injektionen und Infusionen",
        items: [
          "Aufbaukuren, Akutbehandlungen, Begleit-Infusionen bei chronischen Erkrankungen",
          "Immunsystemaufbau",
          "Psyche- und Nervenstärkung, Demenz, Depression, BurnOut",
          "Energieaufbau und -stabilisierung",
          "positive Veränderung der Schleimhautqualität",
          "Durchblutung und Gefäßelastizität",
          "Vitamine- und Aminosäuren-Zufuhr",
          "Entgiftung, Neuordnung, Stoffwechselregulation",
          "Aufbau von Lebensenergie"
        ]
      },
      {
        title: "Neural- und Segment-Therapie",
        items: [
          "gezielte Injektionen bauen das elektrische Potential der Zellmembran (Hülle) wieder auf",
          "Aktivierung der Lebensenergie durch Harmonisierung und Stärkung der Meridiane",
          "schmerzlindernd, blockadelösend, narbenentstörend, entkrampfend, entzündungshemmend"
        ]
      },
      {
        title: 'Blutegel - die kleinen Helfer in "meiner Praxis mit Biss"',
        items: [
          "blutreinigend und -entgiftend, durchblutungsfördernd, entzündungshemmend, lymphstromanregend, gerinnungsharmonisierend, stauauflösend, schmerzlindernd"
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'Seelen-Kommunikation - Bodenständige Spiritualität',
    subtitle: 'Seelen-Reisen, Seelen-Gespräche, Rückführungen sowie Begleitung aus dem Erdenleben',
    description: 'Seelen-Gespräche mit den Seelen der Tiere. Seelen-Kommunikation aus der Ferne für Mensch und Tier.',
    icon: <Image src="/images/Delfin.jpg" alt="Delfin" width={56} height={56} className="object-cover rounded-full" />,
    quote: 'In meinem Leben gut geerdet, gehe ich mit diesem "medialen Geschenk" dankbar und verantwortungsvoll um. Alle Texte werden von mir für jeden Klienten individuell und kreativ geschrieben.',
    details: [
      {
        title: "Seelen-Reisen, Seelen-Gespräche und Rückführungen",
        items: [
          "Finden von Lebensaufgaben und Talenten",
          "Seelen-Reinigung, -Bestrahlung, -Trennung und -Zusammenführung",
          "positive Gedankenprogrammierung - \"Neuordnung der Seelischen Festplatte\"",
          "Steigerung der Selbstliebe und Lebensfreude",
          "Zusammenführung von Seelenpartnern",
          "Zuversicht für neue Schritte im Leben",
          "Wege aus dem Schmerz - Loslösung von Vergangenem",
          "\"Innenschau\" - Reise in das Innere des Körpers",
          "Partnerschaftsharmonie - unerfüllter Kinderwunsch",
          "Mutter-Kind-Seelen-Gespräche vor und nach der Niederkunft",
          "Trance-Reisen \"Weiblichkeit\" mit Freya, der Göttin der bedingungslosen Liebe",
          "Trance- und Traumreisen mit Kindern und Jugendlichen"
        ]
      },
      {
        title: "Seelen-Kommunikation aus der Ferne",
        items: [
          "Diese besondere Gabe nutze ich achtsam, sehr sensibel und unspektakulär. Nach erteiltem Auftrag darf ich im Alpha-Zustand Seelen-Antworten ohne die Anwesenheit des Fragenden bekommen, die ich aufschreibe und zusende."
        ]
      },
      {
        title: "Begleitung aus dem Erdenleben",
        items: [
          "durch Gespräche und Seelen-Kommunikation bekommt der Mensch Zuversicht und Angstfreiheit sowie Wissen über die Seele, das Universum und die Ewigkeit"
        ]
      },
      {
        title: "Kommunikation mit den Seelen der Tiere",
        items: [
          "gewinnbringend und leidlösend für Tiere und Menschen"
        ]
      }
    ]
  },
  {
    id: 3,
    title: 'Energetische Reinigung - "Ausräucherung" und Heilräuchern',
    subtitle: 'Wann ist der günstigste Zeitpunkt für das Ausräuchern?',
    description: 'Jetzt; denn die Vergangenheit ist präsent in der Gegenwart, die Deine Zukunft ist.',
    icon: <Image src="/images/Horusauge.jpg" alt="Horusauge" width={56} height={56} className="object-cover rounded-full" />,
    details: [
      {
        title: "Heilräuchern",
        items: [
          "Harmonisierung und Heilung der Aura",
          "Aktivierung von Selbstheilungskräften der Seele"
        ]
      },
      {
        title: "Energetische Reinigung",
        items: [
          "für den Frieden in den Lebensräumen von Mensch und Tier",
          "zur energetisch-positiven Veränderung der Atmosphäre",
          "als Hilfe für innere Ruhe und Frieden",
          "für die Steigerung der Konzentration",
          "bei veränderter oder belastender Wohn- und Arbeitsatmosphäre",
          "bei neuen familiären Strukturen, Krankheiten, Streit und Tod",
          "bei relevant geschichtlicher Vergangenheit des Baugrundes",
          "bei Neu- und Umbau und nach dem Umzug"
        ]
      }
    ]
  },
  {
    id: 4,
    title: 'Intensiv-Ausbildung',
    subtitle: 'Die Ausbildung basiert auf der Kunst des planmäßigen Vorgehens -',
    description: 'einer Verknüpfung von Intuition und Methodik. Ausbildungsziel: Seelen-Botschafter',
    icon: <Image src="/images/Ausbildung.jpg" alt="Ausbildung" width={56} height={56} className="object-cover rounded-full" />,
    details: [
      {
        title: "Ausbildung zum Seelen-Botschafter",
        items: [
          "Es geht um den achtsamen Umgang mit feinstofflichen Antworten, was ich über 15 Jahre lang erfolgreich gelernt, angewendet und erweitert habe.",
          "Jeder kann lernen, die Seele mit Hilfe des Körpers nach Bedürfnissen und Wünschen zu fragen.",
          "Richtungsgebende Wünsche der Seele werden bewusst und können im irdischen Leben umgesetzt werden.",
          "Ich priorisiere den Einzelunterricht - bei Bedarf nehmen pro Kurseinheit höchstens 4 Schüler teil."
        ]
      }
    ]
  }
];

export default function Home() {
  return (
    <div>
      {/* Hero Section with Image beside Text */}
      <section className="relative bg-gradient-to-b from-primary/20 to-white py-16 sm:py-20 md:py-32">
        <Container>
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Text Content */}
              <div className="text-center lg:text-left">
                <h1 className="text-3xl sm:text-4xl font-sans font-normal tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                  Heilpraktikerin Claudia Tiesler
                </h1>
                <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-8 text-gray-600">
                  Naturheilverfahren seit 1988
                </p>
                <p className="text-base sm:text-lg leading-8 text-gray-600">
                  Seele-Körper-Mediation (aussöhnende Konfliktlösung) seit 2011
                </p>
                <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center lg:items-start lg:justify-start justify-center gap-4 sm:gap-x-6">
                  <Button href="/kontakt" variant="primary">
                    Termin vereinbaren
                  </Button>
                </div>
              </div>

              {/* Image */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative aspect-[3/4] w-72 sm:w-80 lg:w-full lg:max-w-sm rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src="/images/photo_2025-10-12_22-40-29.jpg"
                    alt="Claudia Tiesler Heilpraktikerin"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Vision Section */}
      <section className="py-12 sm:py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <SectionTitle
              title="Meine Vision"
              centered
            />
            <div className="mt-6 space-y-4">
              <blockquote className="text-lg sm:text-xl italic text-gray-700">
                {'"'}Wenn ich das Leben achte, achtet es mich.{'"'}
              </blockquote>
              <blockquote className="text-lg sm:text-xl italic text-gray-700">
                <span className="block">{'"'}Ich bin bodenständig bei meiner Arbeit,</span>
                <span className="block">bei der die Kräfte des Universums auf meine Klienten übertragen werden.{'"'}</span>
              </blockquote>
            </div>
          </div>
        </Container>
      </section>

      {/* Therapieangebote */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <Container>
          <SectionTitle
            title="Meine Therapieangebote"
            subtitle="Ganzheitliche Heilmethoden für Körper und Seele"
            centered
          />
          <div className="mt-10 sm:mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredTherapies.map((therapy) => (
              <div
                key={therapy.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex-shrink-0">
                      {therapy.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 leading-tight">{therapy.title}</h3>
                  </div>

                  {therapy.subtitle && (
                    <p className="text-gray-600 mb-2 font-medium">{therapy.subtitle}</p>
                  )}

                  <p className="text-gray-600 mb-4">{therapy.description}</p>

                  {'quote' in therapy && therapy.quote && (
                    <div className="bg-primary/5 p-4 rounded-lg mb-4">
                      <p className="text-sm italic text-gray-700">{therapy.quote}</p>
                    </div>
                  )}

                  {therapy.details && (
                    <div className="space-y-4 mb-6">
                      {therapy.details.map((detail, index) => (
                        <div key={index}>
                          <h4 className="font-semibold text-gray-800 mb-2">{detail.title}</h4>
                          <ul className="space-y-1">
                            {detail.items.map((item, itemIndex) => (
                              <li key={itemIndex} className="text-sm text-gray-600 flex items-start gap-2">
                                {item && <span className="text-primary mt-1 flex-shrink-0">•</span>}
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact CTA */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Starten Sie Ihre Heilungsreise
            </h2>
            <div className="mt-6 space-y-2 text-lg leading-8 text-gray-600">
              <p>Termine in der Praxis in Furth im Wald</p>
              <p>Hausbesuche nach Absprache</p>
              <p>Betreuung aus der Ferne, auch ohne persönliche Anwesenheit oder per Videokonferenz</p>
            </div>
            <div className="mt-10">
              <Button href="/kontakt" variant="primary">
                Kontakt aufnehmen
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Wichtige Hinweise */}
      <section className="py-8 bg-gray-50">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="p-6 bg-primary/5 rounded-xl border border-primary/10">
              <p className="text-sm font-semibold text-gray-700 mb-3">Wichtige Hinweise zu spirituellen Therapien</p>
              <ul className="list-disc pl-5 space-y-1 text-xs text-gray-500">
                <li>Alle spirituellen Therapien werden individuell auf Ihre Bedürfnisse angepasst.</li>
                <li>Die Sitzungen finden in einem geschützten, ruhigen Rahmen statt.</li>
                <li>Für den Erfolg der Therapie ist Ihre Offenheit und Bereitschaft, sich auf den Prozess einzulassen, wichtig.</li>
                <li>Spirituelle Therapien sind eine Ergänzung zur schulmedizinischen Behandlung, kein Ersatz.</li>
                <li>Die Erstberatung umfasst ein ausführliches Gespräch, in dem wir gemeinsam die für Sie passende Methode auswählen.</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
