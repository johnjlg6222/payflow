import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PayFlow - Analytique de Paiements pour les Entreprises",
  description:
    "Centralisez, analysez et optimisez tous vos flux de paiement en un seul dashboard. Stripe, PayPal, Square et plus encore.",
  openGraph: {
    title: "PayFlow - Analytique de Paiements",
    description:
      "La plateforme d'analytique de paiements pour les entreprises modernes.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
