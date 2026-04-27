import { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Kontakt - Claudia Tiesler | Heilpraktikerin in Furth im Wald",
  description: "Kontaktieren Sie Claudia Tiesler für Termine und Hausbesuche in Bayern. Naturheilverfahren, spirituelle Therapien und ganzheitliche Heilung.",
  alternates: {
    canonical: "https://www.koerper-seele-gesundheit.com/kontakt",
  },
};

export default function KontaktPage() {
  return (
    <div className="bg-secondary-dark min-h-screen">
      {/* Hero Section */}
      <section className="relative py-12 sm:py-20 md:py-32">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Kontakt aufnehmen
            </h1>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-10 sm:py-16">
        <Container>
          <div className="mx-auto max-w-4xl">
            {/* Contact Section */}
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">Kontakt</h2>

              <div className="grid gap-8 md:grid-cols-2 max-w-3xl mx-auto">
                {/* Praxisadresse */}
                <div className="text-white">
                  <h3 className="text-xl font-semibold mb-4 text-primary-light">Praxisadresse:</h3>
                  <div className="space-y-2 text-gray-200">
                    <p>Bahnhofstraße 21</p>
                    <p>93437 Furth im Wald</p>
                    <p className="mt-4">
                      <span aria-hidden="true">📞</span>{" "}
                      <a href="tel:+4917656928577" className="hover:text-primary-light transition-colors">
                        0176 - 56 92 85 77
                      </a>
                    </p>
                    <p>
                      <span aria-hidden="true">📧</span>{" "}
                      <a href="mailto:seelenreinigung@gmail.com" className="hover:text-primary-light transition-colors">
                        seelenreinigung@gmail.com
                      </a>
                    </p>
                    <p>
                      <span aria-hidden="true">🌐</span> koerper-seele-gesundheit.com
                    </p>
                  </div>
                </div>

                {/* Sprechzeiten & Qualifikation */}
                <div className="text-white">
                  <h3 className="text-xl font-semibold mb-4 text-primary-light">Sprechzeiten:</h3>
                  <div className="space-y-2 text-gray-200 mb-6">
                    <p>Termine nach Vereinbarung</p>
                    <p>Hausbesuche nach Absprache</p>
                  </div>

                  <h3 className="text-xl font-semibold mb-4 text-primary-light">Qualifikation:</h3>
                  <div className="space-y-2 text-gray-200">
                    <p>Heilpraktikerin seit 1988</p>
                    <p>Hypnose-Ausbildung 2011</p>
                    <p>Seele-Körper-Mediatorin seit 2011</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Vision Quotes */}
            <div className="text-center mb-12">
              <div className="space-y-6">
                <blockquote className="text-lg sm:text-xl italic text-primary-light">
                  {'"'}Die Liebe ist das Vitamin für das Überleben des Menschen.{'"'}
                </blockquote>
              </div>
            </div>

            {/* Map Section */}
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white mb-2">So finden Sie mich</h2>
              <p className="text-gray-200 mb-8">zentral gelegen in Furth im Wald</p>

              <div className="relative w-full aspect-video rounded-2xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2595.074562669612!2d12.833899776891493!3d49.30502557139676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470a7c8e8e8e8e8f%3A0x8e8e8e8e8e8e8e8e!2sBahnhofstra%C3%9Fe%2021%2C%2093437%20Furth%20im%20Wald!5e0!3m2!1sde!2sde!4v1620000000000!5m2!1sde!2sde"
                  className="absolute inset-0 w-full h-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps - Praxis Claudia Tiesler, Bahnhofstraße 21, Furth im Wald"
                ></iframe>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
