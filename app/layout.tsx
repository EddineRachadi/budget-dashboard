import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Budget Dashboard — Suivi de vos finances personnelles",
  description:
    "Suivez vos dépenses et revenus, visualisez leur répartition par catégorie et gardez le contrôle de votre budget.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
