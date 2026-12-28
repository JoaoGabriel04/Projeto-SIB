import type { Metadata, Viewport } from "next";
import { Figtree, Unbounded } from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({ variable: "--font-unbounded", subsets: ["latin"], weight: ["600"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SIB: passe o cartão e entre",
  description: "O SIB identifica cada aluno na entrada da escola com um cartão de QR Code. Projeto estudantil de 2022, refeito em 2026.",
};

export const viewport: Viewport = { themeColor: "#1fe3a2", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${unbounded.variable} ${figtree.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
