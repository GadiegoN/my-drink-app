import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mansão Maromba Drinks | Sabor Energético, Sem Estimulantes",
  description:
    "A nova linha de bebidas alcoólicas premium. O sabor do energético sem os efeitos colaterais da cafeína.",
};

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["300", "400", "600", "900"],
  variable: "--font-kanit",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${kanit.variable} scroll-smooth`}>
      <body className="antialiased bg-black text-white">{children}</body>
    </html>
  );
}
