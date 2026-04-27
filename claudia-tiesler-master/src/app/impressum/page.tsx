import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Rechtliche Informationen und Impressum der Heilpraxis von Claudia Tiesler in Furth im Wald.",
  alternates: {
    canonical: "https://www.koerper-seele-gesundheit.com/impressum",
  },
};

export default function ImpressumPage() {
  return (
    <div className="bg-background py-12 md:py-16">
      <Container>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-8">
            Impressum
          </h1>
          
          <div className="prose max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-primary mb-4">
                Angaben gemäß § 5 TMG
              </h2>
              
              <p className="mb-6">
                Claudia Tiesler<br />
                Heilpraktikerin<br />
                Bahnhofstraße 21<br />
                93437 Furth im Wald
              </p>
              
              <h3 className="text-xl font-heading font-semibold text-primary mt-6 mb-3">
                Kontakt
              </h3>
              <p className="mb-4">
                Telefon: 0176-56 92 85 77<br />
                E-Mail: seelenreinigung@gmail.com
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-primary mb-4">
                Berufsbezeichnung und berufsrechtliche Regelungen
              </h2>
              
              <p className="mb-4">
                Berufsbezeichnung: Heilpraktikerin<br />
                Zuständige Aufsichtsbehörde: Gesundheitsamt Cham<br />
                Verliehen durch: Deutschland<br />
              </p>
              
              <p className="mb-4">
                Die Tätigkeit der Heilpraktikerin unterliegt in Deutschland dem Gesetz über die berufsmäßige Ausübung der Heilkunde ohne Bestallung (Heilpraktikergesetz).
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-primary mb-4">
                Haftung für Inhalte
              </h2>
              
              <p className="mb-4">
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
              </p>
              <p className="mb-4">
                Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-primary mb-4">
                Haftung für Links
              </h2>
              
              <p className="mb-4">
                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.
              </p>
              <p className="mb-4">
                Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-primary mb-4">
                Urheberrecht
              </h2>
              
              <p className="mb-4">
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.
              </p>
              <p className="mb-4">
                Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
              </p>
            </section>
            
            <div className="mt-12 text-center">
              <Link href="/" className="inline-block px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors">
                Zurück zur Startseite
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
} 