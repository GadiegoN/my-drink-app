export type FlavorProfile = {
  id: string;
  name: string;
  description: string;
  color: string;
  accent: string;
};

export const flavors: FlavorProfile[] = [
  {
    id: "gin-tropical",
    name: "Gin Tropical",
    description:
      "A vibração do verão em cada gole. Notas cítricas intensas com um final suave e refrescante.",
    color: "from-yellow-400 to-orange-500",
    accent: "bg-orange-500",
  },
  {
    id: "gin-melancia",
    name: "Gin Melancia",
    description:
      "Doce na medida certa, com o frescor suculento da melancia. Perfeito para o sunset.",
    color: "from-red-400 to-pink-600",
    accent: "bg-pink-500",
  },
  {
    id: "gin-morango-hibisco",
    name: "Gin Morango & Hibisco",
    description:
      "Uma combinação exótica e floral. O equilíbrio perfeito entre o doce do morango e a elegância do hibisco.",
    color: "from-pink-500 to-purple-600",
    accent: "bg-purple-500",
  },
  {
    id: "gin-laranja-maracuja",
    name: "Gin Laranja & Maracujá",
    description:
      "Citricidade em dobro. Uma explosão tropical que desperta os sentidos sem precisar de estimulantes.",
    color: "from-orange-400 to-yellow-300",
    accent: "bg-yellow-400",
  },
  {
    id: "gin-maca-verde",
    name: "Gin Maçã Verde",
    description:
      "Acidez eletrizante e sabor marcante. Para quem busca uma experiência sensorial intensa.",
    color: "from-green-400 to-emerald-600",
    accent: "bg-green-500",
  },
];
