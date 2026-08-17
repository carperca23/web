import type { Metadata } from "next";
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

const siteUrl = "https://carlosperezcantalapiedra.dev";
const title = "Carlos Pérez Cantalapiedra — Ciberseguridad, IA & Sistemas Embebidos";
const description =
  "Ingeniero Informático especializado en ciberseguridad, agentes de IA y sistemas embebidos. Grado en Ingeniería Informática por la US, cursando el Máster en Lógica, Computación e IA.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Carlos Pérez Cantalapiedra",
    "Ciberseguridad",
    "Inteligencia Artificial",
    "Sistemas embebidos",
    "Ingeniero Informático",
    "Sevilla",
    "Universidad de Sevilla",
  ],
  authors: [{ name: "Carlos Pérez Cantalapiedra" }],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Carlos Pérez Cantalapiedra",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink">{children}</body>
    </html>
  );
}
