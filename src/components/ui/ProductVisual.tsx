import { FlavorProfile } from "@/lib/data";

export default function ProductVisual({ flavor }: { flavor: FlavorProfile }) {
  return (
    <div className="relative w-full h-80 flex items-center justify-center group overflow-hidden rounded-2xl bg-neutral-900 border border-neutral-800">
      <div
        className={`absolute inset-0 opacity-20 bg-linear-to-br ${flavor.color} blur-2xl transition-opacity duration-500 group-hover:opacity-40`}
      />

      <div
        className={`relative w-24 h-56 rounded-3xl bg-linear-to-b ${flavor.color} shadow-2xl flex items-center justify-center transform transition-transform duration-500 group-hover:-translate-y-2`}
      >
        <div className="absolute top-0 left-0 w-full h-full bg-linear-to-r from-white/20 via-transparent to-black/20 rounded-3xl pointer-events-none" />

        <span className="transform -rotate-90 text-white font-black text-2xl tracking-widest drop-shadow-md whitespace-nowrap opacity-90">
          MANSÃO
        </span>
      </div>
    </div>
  );
}
