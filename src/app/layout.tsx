import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ScrollEffects } from "@/components/ScrollEffects";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.flymacstudios.com"),
  title: "Flymac Studios | FPV Drone Filmmaking in Lagos",
  description:
    "Lagos-based FPV drone filmmaking for properties, events, and brands across Nigeria and West Africa.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "Flymac Studios",
    url: "/",
    title: "Flymac Studios | FPV Drone Filmmaking in Lagos",
    description: "Lagos-based FPV drone filmmaking for properties, events, and brands across Nigeria and West Africa.",
    images: [{ url: "/graphite-fpv-pilot.jpg", alt: "Graphite sketch portrait of an FPV drone pilot" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flymac Studios | FPV Drone Filmmaking in Lagos",
    description: "Lagos-based FPV drone filmmaking for properties, events, and brands across Nigeria and West Africa.",
    images: ["/graphite-fpv-pilot.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.flymacstudios.com/#organization",
      name: "Flymac Studios",
      url: "https://www.flymacstudios.com/",
      description: "Lagos-based FPV drone filmmaking for properties, events, and brands across Nigeria and West Africa.",
      telephone: "+2348180095009",
      sameAs: ["https://instagram.com/_slyPapi"],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.flymacstudios.com/#website",
      name: "Flymac Studios",
      url: "https://www.flymacstudios.com/",
      publisher: { "@id": "https://www.flymacstudios.com/#organization" },
      inLanguage: "en-NG",
    },
    {
      "@type": "Service",
      "@id": "https://www.flymacstudios.com/#fpv-filmmaking",
      name: "FPV drone filmmaking",
      provider: { "@id": "https://www.flymacstudios.com/#organization" },
      areaServed: [
        { "@type": "City", name: "Lagos" },
        { "@type": "Country", name: "Nigeria" },
        { "@type": "Place", name: "West Africa" },
      ],
    },
  ],
};

const themeScript = `
  (function() {
    const stored = localStorage.getItem('flymac-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored === 'dark' || (!stored && prefersDark) ? 'dark' : 'light';
    document.documentElement.classList.add(theme);
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </head>
      <body className="font-sans antialiased bg-white dark:bg-dark-bg text-charcoal dark:text-white/90">
        <ThemeProvider>
          {children}
          <ScrollEffects />
        </ThemeProvider>
      </body>
    </html>
  );
}
