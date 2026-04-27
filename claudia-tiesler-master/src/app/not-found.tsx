import Link from 'next/link';
import { FaHome, FaSearch } from 'react-icons/fa';
import { Metadata } from 'next';
import { Container } from '@/components/ui/Container';

export const metadata: Metadata = {
  title: '404 - Seite nicht gefunden | Claudia Tiesler Heilpraktikerin',
  description: 'Die gesuchte Seite wurde nicht gefunden. Besuchen Sie unsere Startseite oder nehmen Sie Kontakt auf.',
  robots: 'noindex, nofollow',
};

export default function NotFound() {
  return (
    <div className="flex flex-grow items-center justify-center bg-gray-50 py-20">
      <Container>
        <div className="max-w-lg w-full mx-auto text-center">
          <p className="text-6xl md:text-8xl font-bold text-primary mb-2" aria-hidden="true">404</p>
          <h1 className="text-2xl md:text-3xl font-medium text-text mb-6">Seite nicht gefunden</h1>
          <p className="text-text-light mb-8 max-w-md mx-auto">
            Die von Ihnen gesuchte Seite wurde nicht gefunden oder ist nicht mehr verfügbar. 
            Bitte kehren Sie zur Startseite zurück oder nehmen Sie Kontakt mit uns auf.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/" 
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
              aria-label="Zurück zur Startseite navigieren"
            >
              <FaHome aria-hidden="true" />
              <span>Zur Startseite</span>
            </Link>
            <Link 
              href="/kontakt" 
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors"
              aria-label="Kontaktseite öffnen"
            >
              <FaSearch aria-hidden="true" />
              <span>Kontakt aufnehmen</span>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
} 