import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mansão Maromba Drinks | Sabor Energético, Sem Estimulantes",
  description:
    "A nova linha de bebidas alcoólicas premium. O sabor do energético sem os efeitos colaterais da cafeína.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className="antialiased bg-black text-white">{children}</body>
    </html>
  );
}
