import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Datenschutzerklärung der Heilpraxis von Claudia Tiesler. Erfahren Sie, wie Ihre Daten bei uns behandelt werden.",
  alternates: {
    canonical: "https://www.koerper-seele-gesundheit.com/datenschutz",
  },
};

export default function DatenschutzPage() {
  return (
    <div className="bg-background py-12 md:py-16">
      <Container>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-8">
            Datenschutzerklärung
          </h1>
          
          <div className="prose max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-primary mb-4">
                1. Datenschutz auf einen Blick
              </h2>
              
              <h3 className="text-xl font-heading font-semibold text-primary mt-6 mb-3">
                Allgemeine Hinweise
              </h3>
              <p className="mb-4">
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen 
                Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen 
                Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz 
                entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.
              </p>
              
              <h3 className="text-xl font-heading font-semibold text-primary mt-6 mb-3">
                Datenerfassung auf dieser Website
              </h3>
              <p className="mb-4">
                <strong>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</strong>
              </p>
              <p className="mb-4">
                Die Datenverarbeitung auf dieser Website erfolgt durch die Websitebetreiberin. Deren 
                Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
              </p>
              
              <h3 className="text-xl font-heading font-semibold text-primary mt-6 mb-3">
                Wie erfassen wir Ihre Daten?
              </h3>
              <p className="mb-4">
                Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich 
                z.B. um Daten handeln, die Sie in ein Kontaktformular eingeben.
              </p>
              <p className="mb-4">
                Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere 
                IT-Systeme erfasst. Das sind vor allem technische Daten (z.B. Internetbrowser, Betriebssystem oder 
                Uhrzeit des Seitenaufrufs). Die Erfassung dieser Daten erfolgt automatisch, sobald Sie diese Website betreten.
              </p>
              
              <h3 className="text-xl font-heading font-semibold text-primary mt-6 mb-3">
                Wofür nutzen wir Ihre Daten?
              </h3>
              <p className="mb-4">
                Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. 
                Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden.
              </p>
              
              <h3 className="text-xl font-heading font-semibold text-primary mt-6 mb-3">
                Welche Rechte haben Sie bezüglich Ihrer Daten?
              </h3>
              <p className="mb-4">
                Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer 
                gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung 
                oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt 
                haben, können Sie diese Einwilligung jederzeit für die Zukunft widerrufen. Außerdem haben Sie das 
                Recht, unter bestimmten Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten 
                zu verlangen.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-primary mb-4">
                2. Allgemeine Hinweise und Pflichtinformationen
              </h2>
              
              <h3 className="text-xl font-heading font-semibold text-primary mt-6 mb-3">
                Datenschutz
              </h3>
              <p className="mb-4">
                Die Betreiberin dieser Seiten nimmt den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln 
                Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften 
                sowie dieser Datenschutzerklärung.
              </p>
              <p className="mb-4">
                Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. 
                Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden können. Die 
                vorliegende Datenschutzerklärung erläutert, welche Daten wir erheben und wofür wir sie nutzen. 
                Sie erläutert auch, wie und zu welchem Zweck das geschieht.
              </p>
              
              <h3 className="text-xl font-heading font-semibold text-primary mt-6 mb-3">
                Hinweis zur verantwortlichen Stelle
              </h3>
              <p className="mb-4">
                Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
              </p>
              <p className="mb-6">
                Claudia Tiesler<br />
                Bahnhofstraße 21<br />
                93437 Furth im Wald<br />
                <br />
                Telefon: 0176-56 92 85 77<br />
                E-Mail: seelenreinigung@gmail.com
              </p>
              <p className="mb-4">
                Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit 
                anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z.B. Namen, 
                E-Mail-Adressen o. Ä.) entscheidet.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-primary mb-4">
                3. Hosting und Content Delivery
              </h2>
              <p className="mb-4">
                Diese Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, gehostet.
                Wenn Sie unsere Website besuchen, werden Ihre personenbezogenen Daten auf den Servern von Vercel verarbeitet.
                Hierbei können auch personenbezogene Daten an den Server von Vercel in den USA übermittelt werden.
              </p>
              <p className="mb-4">
                Die Nutzung von Vercel erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Wir haben ein berechtigtes
                Interesse an einer möglichst zuverlässigen Darstellung unserer Website.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-primary mb-4">
                4. Analyse-Tools
              </h2>

              <h3 className="text-xl font-heading font-semibold text-primary mt-6 mb-3">
                Vercel Analytics
              </h3>
              <p className="mb-4">
                Diese Website nutzt Vercel Analytics, einen Webanalysedienst der Vercel Inc.
                Vercel Analytics erfasst anonymisierte Nutzungsdaten, um die Performance und Nutzung
                der Website zu analysieren. Es werden keine Cookies gesetzt und keine personenbezogenen
                Daten wie IP-Adressen gespeichert. Die Analyse erfolgt auf Grundlage von Art. 6 Abs. 1
                lit. f DSGVO (berechtigtes Interesse an der Optimierung unserer Website).
              </p>
              <p className="mb-4">
                Weitere Informationen finden Sie in der Datenschutzerklärung von Vercel unter:{" "}
                <a href="https://vercel.com/legal/privacy-policy" className="text-primary hover:text-primary-dark underline" target="_blank" rel="noopener noreferrer">
                  https://vercel.com/legal/privacy-policy
                </a>
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-primary mb-4">
                5. Eingebundene Dienste
              </h2>

              <h3 className="text-xl font-heading font-semibold text-primary mt-6 mb-3">
                Google Maps
              </h3>
              <p className="mb-4">
                Auf unserer Kontaktseite nutzen wir den Kartendienst Google Maps der Google Ireland Limited,
                Gordon House, Barrow Street, Dublin 4, Irland. Beim Aufruf der Kontaktseite wird eine Verbindung
                zu den Servern von Google hergestellt und Ihre IP-Adresse an Google übermittelt.
                Weitere Informationen finden Sie in der Datenschutzerklärung von Google:{" "}
                <a href="https://policies.google.com/privacy" className="text-primary hover:text-primary-dark underline" target="_blank" rel="noopener noreferrer">
                  https://policies.google.com/privacy
                </a>
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-primary mb-4">
                6. Ihre Rechte als betroffene Person
              </h2>
              <p className="mb-4">
                Sie haben gegenüber uns folgende Rechte hinsichtlich der Sie betreffenden personenbezogenen Daten:
              </p>
              <ul className="list-disc pl-5 space-y-2 mb-4">
                <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
                <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
                <li>Recht auf Löschung (Art. 17 DSGVO)</li>
                <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
                <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
                <li>Recht auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
              </ul>
              <p className="mb-4">
                Sie haben zudem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde über die Verarbeitung
                Ihrer personenbezogenen Daten durch uns zu beschweren.
              </p>
            </section>

            <div className="mt-12 text-center">
              <p className="text-text-light">
                Letzte Aktualisierung: 27.02.2026
              </p>
              <Link href="/" className="inline-block mt-4 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors">
                Zurück zur Startseite
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
} 