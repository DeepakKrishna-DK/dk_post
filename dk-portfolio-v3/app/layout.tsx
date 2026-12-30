import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./global-styles.css";
import { META_DATA, PERSONAL_INFO, SITE_URL } from "@/lib/data";
import BackgroundEffects from "@/components/ui/BackgroundEffects";
import MotionProvider from "@/components/ui/MotionProvider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#020408",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: META_DATA.title,
  description: META_DATA.description,
  keywords: META_DATA.keywords,
  authors: [{ name: PERSONAL_INFO.name, url: PERSONAL_INFO.github }],
  creator: PERSONAL_INFO.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: META_DATA.openGraph.title,
    description: META_DATA.openGraph.description,
    url: SITE_URL,
    siteName: `${PERSONAL_INFO.name} — Portfolio`,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/port-logo.png",
        width: 512,
        height: 512,
        alt: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: META_DATA.twitter.title,
    description: META_DATA.twitter.description,
    images: ["/port-logo.png"],
  },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/port-logo.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/icon-192.png",
    apple: "/port-logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PERSONAL_INFO.name,
        url: SITE_URL,
        jobTitle: PERSONAL_INFO.role,
        email: `mailto:${PERSONAL_INFO.email}`,
        sameAs: [PERSONAL_INFO.github, PERSONAL_INFO.linkedin],
        image: `${SITE_URL}/port-logo.png`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: META_DATA.title,
        description: META_DATA.description,
        publisher: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased text-white bg-[#020408]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#00F5FF] focus:text-[#020408] focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider focus:shadow-[0_0_20px_rgba(0,245,255,0.6)]"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <BackgroundEffects />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
