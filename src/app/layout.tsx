import type { Metadata } from "next";
import { MascotWidget } from "@/components/mascot/MascotWidget";
import { MotionRoot } from "@/components/motion/MotionRoot";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lumi — Musée des Réussites de l'Humanité (2006–2046) | Nuit de l'Info 2026",
  description:
    "20ᵉ édition de la Nuit de l'Info 2026 : explorez avec Lumi le Musée des Réussites de l'Humanité (2006–2046) — savants fous, Concours Lépine, collectifs passionnés, équipes engagées et hasards heureux.",
  keywords: [
    "Nuit de l'Info 2026",
    "20e édition",
    "Musée des Réussites de l'Humanité",
    "2006-2046",
    "Lumi",
    "CESI Arras",
    "Compagnons d'interface d'antan",
  ],
  openGraph: {
    title: "Lumi — Musée des Réussites de l'Humanité (2006–2046) | Nuit de l'Info 2026",
    description:
      "Sauvez les souvenirs du futur entre 2006 et 2046 aux côtés de Lumi, conservatrice interactive du musée.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className="h-full antialiased dark"
    >
      <body className="min-h-full flex flex-col overflow-x-clip bg-[#0E1116] text-[#F4EFE6] selection:bg-[#D4A359]/30 selection:text-[#F8E2B6]">
        <MotionRoot>
          {children}
          <MascotWidget />
        </MotionRoot>
      </body>
    </html>
  );
}
