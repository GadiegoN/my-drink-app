"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-md border-b border-white/10 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link
          href="/"
          className="text-2xl font-black tracking-tighter text-white"
        >
          MANSÃO<span className="text-neutral-500">.DRINK</span>
        </Link>

        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
          <Link
            href="/"
            className="text-neutral-300 hover:text-white transition-colors"
          >
            HOME
          </Link>
          <Link
            href="/sabores"
            className="text-neutral-300 hover:text-white transition-colors"
          >
            SABORES
          </Link>
          <Link
            href="#conceito"
            className="text-neutral-300 hover:text-white transition-colors"
          >
            CONCEITO
          </Link>
        </div>

        <Link
          href="/sabores"
          className="hidden md:block text-xs font-bold border border-white/20 px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all"
        >
          CONHECER LINHA
        </Link>
      </div>
    </nav>
  );
}
