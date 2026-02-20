import type { Metadata } from "next";
import "./globals.css";
import "./motion.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import Preloader from "@/components/Preloader";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Welman GBAGUIDI — Expert Automatisation, IA & Développement Web",
  description:
    "Portfolio de Welman GBAGUIDI, expert en automatisation n8n, intelligence artificielle et développement web. Solutions sur mesure pour transformer votre business.",
  keywords: [
    "Welman GBAGUIDI",
    "n8n",
    "automatisation",
    "intelligence artificielle",
    "développement web",
    "portfolio",
    "expert IA",
  ],
  authors: [{ name: "Welman GBAGUIDI" }],
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Welman GBAGUIDI — Expert Automatisation, IA & Dev Web",
    description:
      "Solutions d'automatisation, d'IA et de développement web sur mesure.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Preloader />
        <Header />
        <PageTransition>
          <main>{children}</main>
        </PageTransition>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
