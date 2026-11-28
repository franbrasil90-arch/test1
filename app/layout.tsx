import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const archivo = localFont({
  src: "../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://correcerto.com.br"),
  title: {
    default: "Corre Certo — Os apps de entrega certos pra você",
    template: "%s · Corre Certo",
  },
  description:
    "Descubra em 1 minuto quais apps de entrega estão valendo mais a pena na sua cidade, com o bônus da semana e o passo a passo pra se cadastrar de primeira. Grátis.",
  openGraph: {
    title: "Corre Certo — Os apps certos pro seu corre",
    description:
      "Responda 6 perguntas e descubra quais apps de entrega pagam melhor na sua cidade nesta semana. Grátis.",
    locale: "pt_BR",
    type: "website",
    siteName: "Corre Certo",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0f12",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
