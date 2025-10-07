import type { Metadata } from "next";
import { Inter, Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";
import Script from "next/script";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "d3tox - Libertad Transformadora en Cristo",
  description: "Guiamos a las personas a experimentar la libertad transformadora de Cristo mediante la renovación de la mente, integrando la verdad bíblica con principios neurocientíficos para romper ataduras y vivir la plenitud del propósito divino.",
  keywords: "d3tox, transformación, renovación mental, libertad en Cristo, neurociencia cristiana, Romanos 12:2, Juan 8:32, discipulado, sanidad integral",
  authors: [{ name: "Ministerio d3tox" }],
  openGraph: {
    title: "d3tox - Libertad Transformadora en Cristo",
    description: "Experimenta la libertad que Cristo prometió mediante la renovación de tu mente. Planes de transformación de 21, 40 y 90 días basados en la Palabra de Dios.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${poppins.variable} ${jetbrainsMono.variable}`}>
      <head>
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/same-runtime/dist/index.global.js"
        />
      </head>
      <body suppressHydrationWarning className="antialiased font-sans">
        <ClientBody>{children}</ClientBody>
      </body>
    </html>
  );
}
