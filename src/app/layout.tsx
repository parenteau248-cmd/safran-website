import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Safran Premium Bio du Maroc | Taliouine Grade 1 Certifié ISO 3632",
  description: "Achetez le meilleur safran bio du Maroc. Récolté à Taliouine (Anti-Atlas, 1200m), certifié ISO 3632. Safran en filaments premium pour chefs étoilés et particuliers exigeants. Livraison France et Europe.",
  alternates: {
    canonical: "https://safrandumaroc.com"
  },
  openGraph: {
    title: "Safran Premium Bio Maroc | L'Or Rouge de Taliouine",
    description: "Safran exceptionnel Grade 1 bio de Taliouine pour la haute gastronomie. Récolte manuelle, terroir d'exception.",
    url: "https://safrandumaroc.com",
    siteName: "Héritage Marocain - Safran Premium",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "https://safrandumaroc.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Safran Premium de Taliouine, Maroc"
      }
    ]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Héritage Marocain - Safran Premium",
              "image": "https://safrandumaroc.com/logo.png",
              "description": "Safran premium bio de Taliouine, Maroc. Grade 1 certifié ISO 3632.",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Taliouine",
                "addressRegion": "Souss-Massa",
                "addressCountry": "MA"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "30.5267",
                "longitude": "-7.9167"
              },
              "url": "https://safrandumaroc.com",
              "telephone": "+212-XXX-XXXXXX",
              "priceRange": "€€€",
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "127"
              },
              "openingHours": "Mo-Su 09:00-18:00"
            })
          }}
        />
      </head>
      <body
        className={`${playfairDisplay.variable} ${montserrat.variable} antialiased bg-stone-50 text-stone-900`}
      >
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
