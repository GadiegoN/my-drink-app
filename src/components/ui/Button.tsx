import React from "react";
import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "outline";
  className?: string;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const baseStyle =
    "px-8 py-3 rounded-full font-bold transition-all duration-300 transform hover:scale-105 uppercase tracking-wide text-sm";

  const variants = {
    primary:
      "bg-white text-black hover:bg-gray-200 shadow-[0_0_15px_rgba(255,255,255,0.3)]",
    outline:
      "border border-white/30 text-white hover:bg-white/10 backdrop-blur-sm",
  };

  const combinedClasses = `${baseStyle} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return <button className={combinedClasses}>{children}</button>;
}
