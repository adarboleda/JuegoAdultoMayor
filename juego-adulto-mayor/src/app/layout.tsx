import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "El Idioma del Respeto y Nuestra Huella Digital",
  description:
    "Juego interactivo para adultos mayores para aprender Netiqueta y Huella Digital mediante situaciones cotidianas.",
  keywords: ["netiqueta", "huella digital", "adultos mayores", "juego educativo", "internet seguro"],
  openGraph: {
    title: "El Idioma del Respeto y Nuestra Huella Digital",
    description: "Aprende a navegar internet con seguridad y respeto.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${nunito.variable} h-full`}>
      <body className="min-h-full font-nunito antialiased">{children}</body>
    </html>
  );
}
