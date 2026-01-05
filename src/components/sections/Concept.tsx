import { ZapOff, BatteryCharging, Sparkles } from "lucide-react";

export default function Concept() {
  const features = [
    {
      icon: <ZapOff className="w-8 h-8 text-red-400" />,
      title: "Zero Estimulantes",
      text: "Esqueça a taquicardia e a insônia. O sabor é intenso, mas a fórmula é limpa. Sem cafeína, sem taurina.",
    },
    {
      icon: <Sparkles className="w-8 h-8 text-yellow-400" />,
      title: "Sabor Energético",
      text: "Desenvolvemos aromas idênticos aos energéticos premium globais para manter a experiência sensorial que você ama.",
    },
    {
      icon: <BatteryCharging className="w-8 h-8 text-green-400" />,
      title: "Sem 'Crash'",
      text: "A energia vem do momento e da galera, não de químicos. Curta a noite inteira sem a queda brusca de energia depois.",
    },
  ];

  return (
    <section id="conceito" className="py-24 bg-neutral-950 relative">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            A EVOLUÇÃO <br /> DO ROLE.
          </h2>
          <p className="text-neutral-400 max-w-xl">
            Criamos uma categoria nova. Para quem quer o sabor, o estilo e a
            lata na mão, mas preza pelo bem-estar e pelo controle.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-neutral-900/50 border border-white/5 hover:border-white/10 transition-colors"
            >
              <div className="mb-6 p-4 rounded-full bg-white/5 w-fit">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-neutral-400 leading-relaxed text-sm">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
