import type { Metadata, Viewport } from "next";
import { bodyFont, headingFont, numberFont } from "./fonts";
import "./globals.css";
import { contactLinks, pageUrl, site, SITE_URL } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name}, Jaipur | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  // Phones otherwise turn piece codes and the shop number into phone links.
  formatDetection: { telephone: false },
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.name}, Jaipur` }],
  },
  twitter: { card: "summary_large_image" },
};

const storeLd = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  "@id": `${SITE_URL}/#store`,
  name: site.name,
  description: site.description,
  slogan: site.tagline,
  url: pageUrl("/"),
  telephone: site.phone,
  logo: `${SITE_URL}/brand/logo.jpg`,
  image: `${SITE_URL}/photos/shop-front.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.shop}, ${site.address.street}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    addressCountry: "IN",
  },
  hasMap: contactLinks.map,
  sameAs: [contactLinks.instagram],
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: site.name,
  url: pageUrl("/"),
  publisher: { "@id": `${SITE_URL}/#store` },
  inLanguage: "en-IN",
};

export const viewport: Viewport = {
  themeColor: site.colors.background,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${headingFont.variable} ${bodyFont.variable} ${numberFont.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-cream text-espresso">
        {/* Photos fade in with JavaScript; without it they must simply be there. */}
        <noscript>
          <style>{".fade-image{opacity:1!important}"}</style>
        </noscript>
        <JsonLd data={storeLd} />
        <JsonLd data={websiteLd} />
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 pt-24 outline-none sm:pt-28">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
