import type { Metadata } from "next";
import "./globals.css";
import { Be_Vietnam_Pro, Inter_Tight, Tomorrow, IBM_Plex_Mono } from 'next/font/google';
import Script from "next/script";

// Be Vietnam Pro stays the default body face so the internal admin letters
// render exactly as before; the marketing site switches to Inter Tight.
const beVietnamPro = Be_Vietnam_Pro({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-sans',
  display: 'swap',
});

// Marketing site faces: a squared techno display face and a monospace body.
const tomorrow = Tomorrow({
  subsets: ["latin"],
  weight: ['400', '500', '600'],
  variable: '--font-display',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const BASE_URL = "https://rebellion.in";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Rebellion — Driving Technology for mankind",
    template: "%s | Rebellion LLP",
  },
  description:
    "Rebellion is a technology services and product company working across fintech, climate, blockchain, payments and research — makers of TierraTrace and BluPay.",
  keywords: [
    "technology services", "fintech", "climate tech", "blockchain", "payments",
    "offline payments", "BluPay", "TierraTrace", "research", "India", "rebellion",
  ],
  authors: [{ name: "Rebellion", url: BASE_URL }],
  creator: "Rebellion",
  publisher: "Rebellion",

  // Icons come from app/icon.png, app/apple-icon.png and app/favicon.ico.

  // Open Graph (for link previews + Google's rich results)
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: "Rebellion",
    title: "Rebellion — Driving Technology for mankind",
    description:
      "Technology services and products across fintech, climate, blockchain, payments and research.",
    images: [
      {
        url: "/brand/og.png",
        width: 1200,
        height: 1200,
        alt: "Rebellion",
      },
    ],
  },

  // Twitter card
  twitter: {
    card: "summary",
    title: "Rebellion — Driving Technology for mankind",
    description:
      "Technology services and products across fintech, climate, blockchain, payments and research.",
    images: ["/brand/og.png"],
  },

  // Canonical URL
  alternates: {
    canonical: BASE_URL,
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// JSON-LD schemas
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Rebellion",
  alternateName: "Rebellion",
  url: BASE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${BASE_URL}/brand/rebellion-mark.png`,
    width: 512,
    height: 512,
  },
  description:
    "Rebellion is a technology services and product company working across fintech, climate, blockchain, payments and research.",
  foundingDate: "2023",
  foundingLocation: {
    "@type": "Place",
    addressCountry: "IN",
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
    addressRegion: "Tamil Nadu",
  },
  telephone: "+916381141795",
  email: "info@rebellion.in",
  sameAs: [
    "https://github.com/RebellionIndia",
    "https://linkedin.com/company/rebellion",
    "https://twitter.com/rebellion",
    "https://instagram.com/rebellion",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+916381141795",
    email: "info@rebellion.in",
    contactType: "customer support",
    areaServed: "Worldwide",
    availableLanguage: "English",
    url: `${BASE_URL}/#contact`,
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${BASE_URL}/#local-business`,
  name: "Rebellion",
  description: "Technology services and product company working across fintech, climate, blockchain, payments and research.",
  url: BASE_URL,
  telephone: "+916381141795",
  email: "info@rebellion.in",
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
    addressRegion: "Tamil Nadu",
  },
  logo: `${BASE_URL}/brand/rebellion-mark.png`,
  image: `${BASE_URL}/brand/rebellion-mark.png`,
  priceRange: "$$$$",
  openingHours: "Mo-Fr 09:00-18:00",
  sameAs: [
    "https://github.com/RebellionIndia",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Rebellion",
  url: BASE_URL,
  description: "Driving Technology for mankind.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${beVietnamPro.className} ${interTight.variable} ${tomorrow.variable} ${plexMono.variable} bg-white text-[#1A1A1A] antialiased selection:bg-accent selection:text-white`}>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-71J4X92HG4"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-71J4X92HG4');`}
        </Script>

        {/* Force-unregister any old service workers from the old website deployment */}
        <Script
          id="kill-service-workers"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.getRegistrations().then(function(registrations) {
                    for(let registration of registrations) {
                      registration.unregister();
                      console.log('Old ServiceWorker unregistered.');
                    }
                  });
                });
              }
            `,
          }}
        />
        {/* JSON-LD Structured Data — plain <script>, not next/script, so it's
            present in the server-rendered HTML rather than injected after hydration */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
