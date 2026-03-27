import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SA Beauty Studio | Salão de Beleza em São Paulo",
  description:
    "Realce sua beleza com quem entende de cuidado e estilo. Atendimento profissional em cabelo, unhas e estética em São Paulo. Agende pelo WhatsApp.",
  keywords:
    "salão de beleza são paulo, cabelo, unhas, estética, manicure, pedicure, coloração, escova, limpeza de pele, sobrancelha, SA Beauty Studio",
  openGraph: {
    title: "SA Beauty Studio | Salão de Beleza em São Paulo",
    description:
      "Atendimento profissional em cabelo, unhas e estética. Agende seu horário e cuide de você.",
    type: "website",
    locale: "pt_BR",
    siteName: "SA Beauty Studio",
  },
  robots: {
    index: true,
    follow: true,
  },
  authors: [{ name: "SA Beauty Studio" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
