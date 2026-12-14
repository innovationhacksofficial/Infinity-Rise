import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { COMPANY_CONFIG } from "@/config/company";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#081B45",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_CONFIG.siteUrl),
  title: {
    default: "Infinity Rise — Rise Without Limits. | Intelligent Digital & AI Solutions",
    template: "%s | Infinity Rise",
  },
  description:
    "Infinity Rise transforms ambitious ideas into intelligent digital solutions—engineering AI automation, SaaS platforms, web & mobile apps, cloud architectures, and enterprise software.",
  keywords: [
    "Infinity Rise",
    "Rise Without Limits",
    "AI & Automation",
    "SaaS Product Development",
    "Enterprise Software Solutions",
    "Website Development",
    "Mobile App Development",
    "Cloud Solutions",
    "UI/UX Design",
    "Business Digital Transformation",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: COMPANY_CONFIG.siteUrl,
    siteName: COMPANY_CONFIG.name,
    title: "Infinity Rise — Infinite Possibilities. Limitless Growth.",
    description:
      "We transform ambitious ideas into intelligent digital solutions, empowering businesses to innovate, scale, and rise beyond boundaries.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Infinity Rise — Rise Without Limits.",
    description:
      "Intelligent software engineering, AI automation, cloud architecture, and digital product design.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: COMPANY_CONFIG.name,
        slogan: COMPANY_CONFIG.tagline,
        url: COMPANY_CONFIG.siteUrl,
        email: COMPANY_CONFIG.contactEmail,
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "general",
            email: COMPANY_CONFIG.contactEmail,
          },
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: COMPANY_CONFIG.enquiriesEmail,
          },
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: COMPANY_CONFIG.supportEmail,
          },
        ],
        description: COMPANY_CONFIG.description,
        sameAs: COMPANY_CONFIG.socialProfiles.map((p) => p.href),
      },
      {
        "@type": "WebSite",
        name: COMPANY_CONFIG.name,
        url: COMPANY_CONFIG.siteUrl,
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-white text-[#081B45] antialiased selection:bg-[#DBEAFE] selection:text-[#081B45]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-[#081B45] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <MotionProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
