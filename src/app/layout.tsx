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
  title: "Flymac Studios | Live to Tell Stories",
  description:
    "Flymac Studios creates cinematic FPV drone films for places, events, and ideas in motion.",
  openGraph: {
    title: "Flymac Studios | FPV stories in motion",
    description: "Cinematic FPV filmmaking for places, events, and ideas in motion.",
  },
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
