import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My_Vlogue",
  description: "Partage tes cours et ressources pédagogiques entre étudiants",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="antialiased">{children}</body>
    </html>
  );
}