import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { Be_Vietnam_Pro, League_Spartan } from 'next/font/google';
import Script from "next/script";

const beVietnamPro = Be_Vietnam_Pro({ 
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ["latin"],
});

const leagueSpartan = League_Spartan({
  weight: ['400', '500', '600', '700', '800', '900'],
  subsets: ["latin"],
  variable: '--font-league-spartan',
});

const BASE_URL = "https://rebellion.in";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Rebellion — Deep Tech. For Humanity.",
    template: "%s | Rebellion",
  },
  description:
    "Rebellion builds secure digital infrastructure — post-quantum cryptography, blockchain, AI, and enterprise systems for governments, businesses, and developers.",
  keywords: [
    "quantum security", "blockchain", "AI", "deep tech", "India",
    "QSCL", "cryptography", "post-quantum", "research lab", "rebellion",
  ],
  authors: [{ name: "Rebellion", url: BASE_URL }],
  creator: "Rebellion",
  publisher: "Rebellion",

  // Favicon / Icons
  icons: {
    icon: [
      { url: "/rebellion-logo.png", type: "image/png" },
    ],
    apple: "/rebellion-logo.png",
    shortcut: "/rebellion-logo.png",
  },

  // Open Graph (for link previews + Google's rich results)
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: "Rebellion",
    title: "Rebellion — Deep Tech. For Humanity.",
    description:
      "Building post-quantum cryptography, blockchain, AI, and enterprise technologies for governments and businesses worldwide.",
    images: [
      {
        url: "/rebellion-logo.png",
        width: 512,
        height: 512,
        alt: "Rebellion Logo",
      },
    ],
  },

  // Twitter card
  twitter: {
    card: "summary",
    title: "Rebellion — Deep Tech. For Humanity.",
    description:
      "Building post-quantum cryptography, blockchain, AI and enterprise technologies.",
    images: ["/rebellion-logo.png"],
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
    url: `${BASE_URL}/rebellion-logo.png`,
    width: 512,
    height: 512,
  },
  description:
    "Rebellion is a deep-tech research and engineering organisation building foundational infrastructure in cryptography, AI, blockchain, and quantum technologies.",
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
    url: `${BASE_URL}/contact`,
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${BASE_URL}/#local-business`,
  name: "Rebellion",
  description: "Deep-tech research and consulting firm specialising in post-quantum cryptography, blockchain, AI, and enterprise technologies.",
  url: BASE_URL,
  telephone: "+916381141795",
  email: "info@rebellion.in",
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
    addressRegion: "Tamil Nadu",
  },
  logo: `${BASE_URL}/rebellion-logo.png`,
  image: `${BASE_URL}/rebellion-logo.png`,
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
  description: "Deep Tech. For Humanity.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Explicit favicon tag for maximum browser/crawler compatibility */}
        <link rel="icon" href="/rebellion-logo.png" type="image/png" />
        <link rel="shortcut icon" href="/rebellion-logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/rebellion-logo.png" />
      </head>
      <body className={`${beVietnamPro.className} ${leagueSpartan.variable} bg-white text-namo-black antialiased selection:bg-accent selection:text-white`}>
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
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
