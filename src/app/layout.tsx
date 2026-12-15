import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Guilherme Carrion · desenvolvedor full-stack",
  description: "Portfólio de Guilherme Carrion: sistemas de gestão em Next.js, Prisma e PostgreSQL, como o Moven.",
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#050806" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={mono.variable}>
      <body>{children}</body>
    </html>
  );
}
