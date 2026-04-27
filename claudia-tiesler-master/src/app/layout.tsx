import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Header from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.koerper-seele-gesundheit.com"),
  title: {
    template: "%s | Claudia Tiesler Heilpraktikerin",
    default: "Claudia Tiesler | Heilpraktikerin für Naturheilverfahren in Furth im Wald",
  },
  description:
    "Claudia Tiesler, Heilpraktikerin in Furth im Wald seit 1988, bietet Naturheilverfahren, Seelenarbeit und spirituelle Therapien. Hausbesuche in ganz Bayern möglich.",
  keywords: [
    "Heilpraktikerin",
    "Naturheilverfahren",
    "Aderlass",
    "Blutegeltherapie",
    "Spirituelle Therapien",
    "Seelenarbeit",
    "Energetische Reinigung",
    "Heilräuchern",
    "Seelen-Kommunikation",
    "Rückführungen",
    "Neuraltherapie",
    "Infusionen",
    "Seminare",
    "Furth im Wald",
    "Bayern",
    "Hausbesuche",
    "ganzheitliche Heilung",
    "alternative Medizin",
    "Naturheilkunde",
  ],
  authors: [{ name: "Claudia Tiesler" }],
  creator: "Claudia Tiesler",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "https://www.koerper-seele-gesundheit.com/",
    title: "Claudia Tiesler | Heilpraktikerin in Furth im Wald",
    description:
      "Ganzheitliche Therapien für Körper und Seele in der Heilpraxis von Claudia Tiesler. Naturheilverfahren, Seelenarbeit und spirituelle Begleitung seit 1988.",
    siteName: "Claudia Tiesler Heilpraktikerin",
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Claudia Tiesler Heilpraktikerin'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Claudia Tiesler | Heilpraktikerin in Furth im Wald',
    description: 'Ganzheitliche Therapien für Körper und Seele. Naturheilverfahren, Seelenarbeit und spirituelle Begleitung seit 1988.',
    images: ['/images/og-image.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' }
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }
    ],
    shortcut: ['/favicon.ico']
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de" className={`${inter.variable} ${montserrat.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://www.koerper-seele-gesundheit.com",
              "name": "Claudia Tiesler Heilpraktikerin",
              "image": "https://www.koerper-seele-gesundheit.com/images/og-image.jpg",
              "url": "https://www.koerper-seele-gesundheit.com",
              "telephone": "+4917656928577",
              "email": "seelenreinigung@gmail.com",
              "priceRange": "$$",
              "description": "Claudia Tiesler ist Heilpraktikerin in Furth im Wald und bietet ein breites Spektrum an alternativen und ganzheitlichen Heilmethoden für Körper und Seele.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Bahnhofstraße 21",
                "addressLocality": "Furth im Wald",
                "postalCode": "93437",
                "addressCountry": "DE"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 49.305026,
                "longitude": 12.836088
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "description": "Termine nach Vereinbarung"
              },
              "sameAs": [
                "https://koerper-seele-gesundheit.com"
              ]
            })
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-text font-sans">
        <a href="#main-content" className="skip-link">
          Zum Inhalt springen
        </a>

        <Header />

        <main id="main-content" className="flex-grow pt-24">
          {children}
        </main>

        <Footer />

        <Analytics />
      </body>
    </html>
  );
}
