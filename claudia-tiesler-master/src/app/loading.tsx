import { Container } from '@/components/ui/Container';

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[50vh] w-full">
      <Container>
        <div className="flex flex-col items-center justify-center gap-4">
          <div
            className="h-16 w-16 rounded-full border-4 border-gray-200 border-t-primary animate-spin motion-reduce:animate-none"
            role="status"
            aria-label="Seite wird geladen"
          />
          <p className="text-text-light text-lg">Laden...</p>
        </div>
      </Container>
    </div>
  );
}
