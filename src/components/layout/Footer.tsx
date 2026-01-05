export default function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 py-12">
      <div className="container mx-auto px-6 text-center md:text-left">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
          <h2 className="text-2xl font-black text-neutral-800">
            MANSÃO MAROMBA
          </h2>
          <p className="text-neutral-500 text-sm max-w-md text-center md:text-right">
            A revolução do sabor energético. Sem crash, sem limites. Apenas o
            puro lifestyle.
          </p>
        </div>

        <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-600">
          <p>
            &copy; {new Date().getFullYear()} Mansão Maromba Drinks. Todos os
            direitos reservados.
          </p>
          <div className="flex items-center gap-2 text-red-200">
            <span className="w-8 h-8 rounded-full border border-red-900/50 flex items-center justify-center text-red-700 font-bold">
              18+
            </span>
            <p>Beba com moderação. Não compartilhe com menores de 18 anos.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
