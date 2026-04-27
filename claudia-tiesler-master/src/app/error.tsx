'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { FaHome, FaRedo } from 'react-icons/fa';
import { Container } from '@/components/ui/Container';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="flex flex-grow items-center justify-center bg-gray-50 py-20">
      <Container>
        <div className="max-w-lg w-full mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Etwas ist schief gelaufen</h1>
          <div className="w-16 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-text-light mb-8 max-w-md mx-auto">
            Es ist ein unerwarteter Fehler aufgetreten. Wir entschuldigen uns für die Unannehmlichkeiten.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => reset()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
              aria-label="Seite neu laden und erneut versuchen"
            >
              <FaRedo aria-hidden="true" />
              <span>Erneut versuchen</span>
            </button>
            <Link 
              href="/" 
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors"
              aria-label="Zurück zur Startseite navigieren"
            >
              <FaHome aria-hidden="true" />
              <span>Zur Startseite</span>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
} 