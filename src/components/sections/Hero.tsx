import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-150 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-neutral-800 via-black to-black opacity-80" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-purple-600 rounded-full blur-[120px] opacity-20 animate-pulse"></div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-xs font-bold tracking-widest text-neutral-300 mb-6 backdrop-blur-sm">
          NOVA GERAÇÃO DE DRINKS
        </span>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-6 leading-[0.9]">
          SABOR QUE ATIVA.
          <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-600">
            SEM COLATERAIS.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          A experiência sensorial de um energético premium misturado ao melhor
          Gin ou Vodka. Zero cafeína. Zero taurina. 100% vibe.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Button href="/sabores">EXPLORAR SABORES</Button>
          <Button href="#conceito" variant="outline">
            ENTENDA O CONCEITO
          </Button>
        </div>
      </div>
    </section>
  );
}
