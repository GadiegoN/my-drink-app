import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductVisual from "@/components/ui/ProductVisual";
import { flavors } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sabores | Mansão Maromba Drinks",
  description:
    "Conheça nossa linha completa de Gins e Vodkas com sabor energético sem cafeína.",
};

export default function SaboresPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white">
      <Navbar />

      <section className="pt-40 pb-20 px-6">
        <div className="container mx-auto text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            MENU DE EXPERIÊNCIAS
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            Cada lata, uma nova sensação. Drinks prontos para beber, com teor
            alcoólico equilibrado e sabor explosivo.
          </p>
        </div>

        <div className="container mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {flavors.map((flavor) => (
            <div key={flavor.id} className="flex flex-col h-full">
              <ProductVisual flavor={flavor} />

              <div className="mt-8 flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className={`w-2 h-2 rounded-full ${flavor.accent}`}
                  ></span>
                  <span className="text-xs font-bold tracking-widest text-neutral-500 uppercase">
                    Premium Gin Mix
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-white mb-3">
                  {flavor.name}
                </h2>
                <p className="text-neutral-400 leading-relaxed text-sm mb-6">
                  {flavor.description}
                </p>

                <ul className="text-xs text-neutral-500 space-y-1 mb-6 border-l border-neutral-800 pl-4">
                  <li>• Sem Cafeína / Sem Taurina</li>
                  <li>• Sabor idêntico ao natural</li>
                  <li>• Teor Alcoólico: 5%</li>
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
