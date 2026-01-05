"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled || isOpen
            ? "bg-black/90 backdrop-blur-md border-b border-white/10 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center relative z-50">
          <Link
            href="/"
            className="text-2xl font-black tracking-tighter text-white"
            onClick={() => setIsOpen(false)}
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
              href="/#conceito"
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

          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Alternar menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 bg-black/95 backdrop-blur-xl z-40 flex flex-col items-center pt-32 transition-all duration-300 md:hidden ${
          isOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-5 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-8 text-center w-full px-6">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="text-2xl font-black text-white hover:text-neutral-400 transition-colors py-2 border-b border-white/5"
          >
            HOME
          </Link>
          <Link
            href="/sabores"
            onClick={() => setIsOpen(false)}
            className="text-2xl font-black text-white hover:text-neutral-400 transition-colors py-2 border-b border-white/5"
          >
            SABORES
          </Link>
          <Link
            href="/#conceito"
            onClick={() => setIsOpen(false)}
            className="text-2xl font-black text-white hover:text-neutral-400 transition-colors py-2 border-b border-white/5"
          >
            CONCEITO
          </Link>

          <div className="mt-8 w-full flex justify-center">
            <Link
              href="/sabores"
              onClick={() => setIsOpen(false)}
              className="text-lg font-bold bg-white text-black px-8 py-4 rounded-full w-full max-w-xs transition-transform active:scale-95"
            >
              CONHECER LINHA
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
