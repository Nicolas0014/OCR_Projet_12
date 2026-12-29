import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import "./globals.css";

// Police variable : un seul fichier couvre toutes les graisses de la charte.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Kasa", template: "%s | Kasa" },
  description: "Location de logements entre particuliers",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${inter.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:rounded-[10px] focus:bg-white focus:px-4 focus:py-2 focus:text-primary"
        >
          Aller au contenu principal
        </a>
        <Header />
        <main
          id="contenu"
          tabIndex={-1}
          className="flex flex-1 flex-col outline-none"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
