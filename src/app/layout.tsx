import type { Metadata, Viewport } from "next";
import { Funnel_Display, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });
// títulos: uma grotesca com mais personalidade que a do texto corrido
const display = Funnel_Display({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Guilherme Carrion · desenvolvedor full stack",
  description:
    "Sistemas que tiram o trabalho repetitivo do caminho: automação, dados organizados e regras que não quebram. Moven, DevLog e projetos de IA.",
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#0a0a0a" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${mono.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
