import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const display = localFont({
  src: "../node_modules/@fontsource-variable/big-shoulders-display/files/big-shoulders-display-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-display",
  preload: true,
});

const text = localFont({
  src: "../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-text",
  preload: true,
});

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://correcerto.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Corre Certo — Os apps de entrega certos pro seu corre",
    template: "%s | Corre Certo",
  },
  description:
    "Descubra em 1 minuto quais apps de entrega estão valendo mais a pena na sua cidade, com o bônus da semana e o passo a passo pra se cadastrar de primeira. Grátis.",
  openGraph: {
    title: "Corre Certo — Os apps certos pro seu corre",
    description: "Responda 6 perguntas e descubra quais apps de entrega pagam melhor na sua cidade nesta semana.",
    locale: "pt_BR",
    type: "website",
    siteName: "Corre Certo",
    images: [{ url: "/img/og.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111111",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
