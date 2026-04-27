import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Claudia Tiesler Heilpraktikerin',
    short_name: 'CT Heilpraktikerin',
    description: 'Heilpraktiker-Praxis Claudia Tiesler in Furth im Wald - Naturheilverfahren, Seelenarbeit und spirituelle Therapien seit 1988',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0891b2',
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
} 