# ⚡ Mansão Maromba Drinks

> **A revolução do sabor energético.** Site institucional premium para a nova linha de bebidas alcoólicas da Mansão Maromba.

![Project Banner](/public/banner.png)

## 📖 Sobre o Projeto

Este projeto é uma **Landing Page Institucional** de alta performance desenvolvida para apresentar a nova linha de bebidas alcoólicas "Sabor Energético" (Gin e Vodka sem cafeína/taurina).

O objetivo do site é transmitir o lifestyle da marca: jovem, noturno, energético e premium. O desenvolvimento priorizou **Performance (Core Web Vitals)**, **SEO** e uma **UX Fluida** com animações nativas.

## 🚀 Tecnologias Utilizadas

O projeto foi construído utilizando o que há de mais moderno no ecossistema React:

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router & Server Components)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/) (Nova engine de alta performance)
- **Tipografia:** [Next/Font](https://nextjs.org/docs/basic-features/font-optimization) (Kanit)
- **Ícones:** [Lucide React](https://lucide.dev/)
- **Deploy:** Vercel

## 💎 Destaques Técnicos

- **Zero UI Libraries:** Nenhuma biblioteca de componentes pesada (como MUI ou Bootstrap) foi utilizada. Todos os componentes (Botões, Cards, Navbar) foram construídos do zero para garantir fidelidade máxima ao design system e leveza no bundle.
- **Next.js 16 App Router:** Uso extensivo de _Server Components_ para renderização estática rápida e _Client Components_ apenas onde interatividade é necessária (ex: Menu Mobile).
- **Tailwind v4:** Utilização da nova configuração CSS-first e variáveis nativas para temas (`@theme`).
- **Acessibilidade & SEO:** Tags semânticas HTML5, metadata dinâmica e atributos ARIA configurados.
- **Responsive Design:** Layout fluido que se adapta de celulares pequenos (Menu Overlay) a monitores ultrawide.

## 📂 Estrutura do Projeto

```bash
/src
  ├── app/
  │   ├── layout.tsx       # Configuração global (Fontes, Metadata, CSS)
  │   ├── page.tsx         # Home Page (Hero, Conceito, Destaques)
  │   ├── globals.css      # Tailwind v4 Imports & Custom Scrollbar
  │   └── sabores/         # Rota de apresentação dos produtos
  ├── components/
  │   ├── layout/          # Navbar, Footer
  │   ├── sections/        # Seções da Home (Hero, Concept, etc.)
  │   └── ui/              # Componentes base (Button, ProductVisual)
  └── lib/
      └── data.ts          # Fonte da verdade para dados dos produtos
```

## 🔧 Como Executar Localmente

Certifique-se de ter o **Node.js 22+** instalado.

1. **Clone o repositório:**

```bash
git clone https://github.com/gadiegon/my-drink-app.git
cd mansao-drinks
```

2. **Instale as dependências:**

```bash
npm install
# ou
yarn install
```

3. **Rode o servidor de desenvolvimento:**

```bash
npm run dev
```

4. Acesse `http://localhost:3000` no seu navegador.

## 🎨 Design System

- **Cores:** Paleta Dark Mode (`#0a0a0a`) com acentos em Neon (Roxo, Laranja, Verde) baseados nos sabores.
- **Tipografia:** `Kanit` para títulos (impacto e energia) e `System Sans` para leitura.
- **Visual:** Uso de gradientes CSS para emular o brilho das latas e efeitos de `backdrop-blur` (vidro fosco) na interface.

## 📱 Mobile Experience

A versão mobile conta com um tratamento especial:

- Menu Overlay imersivo com trava de scroll.
- Botões e áreas de toque otimizados (44px+).
- Layouts de grid que se convertem em listas verticais fluidas.

---

<p align="center">
Desenvolvido com ⚡ e Next.js
</p>
