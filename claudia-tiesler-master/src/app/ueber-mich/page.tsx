import { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Über mich - Claudia Tiesler | Heilpraktikerin in Furth im Wald",
  description: "Lernen Sie mich kennen - Heilpraktikerin seit 1988, Hypnose-Therapeutin und Seele-Körper-Mediatorin mit langjähriger Erfahrung in ganzheitlicher Heilung.",
  alternates: {
    canonical: "https://www.koerper-seele-gesundheit.com/ueber-mich",
  },
};

const inspirations = [
  {
    name: 'Sebastian Kneipp',
    quote: '"Die Natur ist die beste Apotheke."',
  },
  {
    name: 'Dr. Dorothea von Erxleben',
    quote: 'erste deutsche Ärztin und ganzheitliche Heilerin',
  },
  {
    name: 'Hildegard von Bingen',
    quote: '"Pflege das Leben, wo Du es triffst"',
  },
  {
    name: 'Alexander von Humboldt',
    quote: '"Alles ist Wechselwirkung"',
  },
  {
    name: 'Heilgeist Rama II',
    quote: '"Der göttliche Funke ist in jedem Wesen"',
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary/20 to-white py-20 md:py-32">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              über mich
            </h1>
          </div>
        </Container>
      </section>

      {/* Personal Info & Contact */}
      <section className="py-16 bg-white">
        <Container>
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Heilpraktikerin Claudia Tiesler
              </h2>
              <p className="text-lg text-gray-600 mb-2">
                Naturheilverfahren seit 1988
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Seele-Körper-Mediation (aussöhnende Konfliktlösung) seit 2011
              </p>
              
              <div className="bg-gray-50 p-6 rounded-lg inline-block">
                <div className="text-gray-700 space-y-2">
                  <p>Bahnhofstraße 21</p>
                  <p>93437 Furth im Wald</p>
                  <p><span aria-hidden="true">📧</span> seelenreinigung@gmail.com</p>
                  <p><span aria-hidden="true">🌐</span> koerper-seele-gesundheit.com</p>
                  <p><span aria-hidden="true">📞</span> 0176 - 56 92 85 77</p>
                </div>
                <p className="mt-4 font-medium text-gray-900">
                  Hausbesuche in Bayern und nach Absprache
                </p>
                <p className="font-medium text-gray-900">
                  Videokonferenzen möglich
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Biography */}
      <section className="py-16 bg-gray-50">
        <Container>
          <div className="mx-auto max-w-4xl">
            <div className="prose prose-lg mx-auto text-gray-700">
              <p className="text-lg leading-relaxed mb-6">
                Ich bin 1962 geboren und leidenschaftliche Heilpraktikerin mit Erfahrung und Kompetenz.
                Ich habe eine Tochter, die erfolgreich und empathisch im Leben steht.
              </p>
              
              <p className="text-lg leading-relaxed mb-6">
                Im Alter von 16 Jahren hatte sich die Berufung zur Heilpraktikerin 
                {'"'}auf meiner Seelenfestplatte manifestiert{'"'}.
                Bis zum meinem 25. Lebensjahr arbeitete ich als Erst- oder Alleinkraft bei Schulmedizinern, 
                die ihre Patienten naturheilkundlich orientiert behandelten.
                Das waren meine ersten Kontakte zu praxisnahen Alternativ-Methoden.
              </p>
              
              <p className="text-lg leading-relaxed mb-6">
                1988 eröffnete ich meine erste Naturheilpraxis im Raum München-Starnberg.
                Parallel arbeitete ich die ersten 6 Jahre als Dozentin 
                bei einer renommierten Heilpraktiker-Schule in München 
                sowie für die Bioresonanztherapie-Gesellschaft
                als Schulungsleiterin im Praxisbereich sowie und auf Messen.
              </p>
              
              <p className="text-lg leading-relaxed">
                Meine Berufung übe ich seit 1988 ohne Unterbrechung 
                als niedergelassene Heilpraktikerin aus.
                Seit 2020 befindet sich meine Naturheilpraxis in Furth im Wald.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Vision Section */}
      <section className="py-16 bg-white">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <SectionTitle 
              title="meine Vision" 
              centered
            />
            <div className="mt-8 space-y-6">
              <blockquote className="text-xl italic text-gray-700 leading-relaxed">
                {'"'}Wenn ich mein Leben zulasse und mich ihm öffne,<br />
                kann es eine Explosion liebender Gedanken, Gefühle und Taten sein.<br />
                Geist, Seele und Körper haben dadurch eine gesunde DNA.{'"'}
              </blockquote>
            </div>
          </div>
        </Container>
      </section>

      {/* Inspirations & Role Models */}
      <section className="py-16 bg-gray-50">
        <Container>
          <SectionTitle 
            title="Inspiration und Vorbilder"
            centered
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {inspirations.map((inspiration) => (
              <div 
                key={inspiration.name}
                className="rounded-lg bg-white p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{inspiration.name}:</h3>
                <p className="text-gray-700 italic">{inspiration.quote}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Dolphin Symbol */}
      <section className="py-16 bg-white">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 flex justify-center">
              <div className="relative w-72 h-56 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/images/Delfin.jpg"
                  alt="Delfin - Lebenstier und Praxis-Symbol"
                  fill
                  sizes="288px"
                  className="object-contain"
                />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Der Delfin, Lebenstier, Glücks- und Praxis-Symbol
            </h2>
            <p className="text-lg italic text-gray-700">
              {'"'}Er ist die Wiedergeburt einer reinen Seele.{'"'}
            </p>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary/10">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Starten Sie Ihre Heilungsreise
            </h2>
            <p className="mt-6 text-lg text-gray-600">
              Ich freue mich darauf,<br />
              Sie auf dem Weg zu mehr Gesundheit und Wohlbefinden begleiten zu dürfen
            </p>
            <div className="mt-10">
              <Button href="/kontakt" variant="primary">
                Kontakt aufnehmen
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
} 