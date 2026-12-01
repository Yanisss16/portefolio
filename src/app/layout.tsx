import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yanis Rkhaili — Développeur Web & Automatisation",
  description:
    "Sites web sur mesure, outils de gestion et automatisation de calculs complexes pour PME, commerçants et artisans. Basé près d'Orléans & Chartres, disponible partout en France.",
  keywords: [
    "développeur web freelance",
    "automatisation Excel",
    "Python",
    "Next.js",
    "optimisation de plannings",
    "Orléans",
    "Chartres",
  ],
  authors: [{ name: "Yanis Rkhaili" }],
  openGraph: {
    title: "Yanis Rkhaili — Développeur Web & Automatisation",
    description:
      "J'aide les entreprises à gagner du temps : sites web sur mesure, outils de gestion et automatisation de calculs complexes.",
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F8FAFC",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-ink">
        {children}
      </body>
    </html>
  );
}
