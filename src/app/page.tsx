import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Concept from "@/components/sections/Concept";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import { flavors } from "@/lib/data";
import ProductVisual from "@/components/ui/ProductVisual";

export default function Home() {
  const highlightFlavors = flavors.slice(0, 3);

  return (
    <main className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white">
      <Navbar />
      <Hero />
      <Concept />

      <section className="py-24 bg-black border-t border-neutral-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-black mb-2">
                O LINE-UP.
              </h2>
              <p className="text-neutral-400">Escolha a sua vibe para hoje.</p>
            </div>
            <Button href="/sabores" variant="outline">
              VER TODOS
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {highlightFlavors.map((flavor) => (
              <div key={flavor.id} className="group cursor-pointer">
                <ProductVisual flavor={flavor} />
                <div className="mt-6">
                  <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                    {flavor.name}
                  </h3>
                  <p className="text-sm text-neutral-500 mt-2 line-clamp-2">
                    {flavor.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
