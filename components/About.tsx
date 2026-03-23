import Image from "next/image";

const values = [
  {
    icon: "🥩",
    title: "Carne Premium",
    description: "Blends artesanais de cortes nobres, moídos diariamente.",
  },
  {
    icon: "🌿",
    title: "Ingredientes Frescos",
    description: "Hortifrúti selecionado toda manhã, sem compromisso.",
  },
  {
    icon: "👨‍🍳",
    title: "Feito com Amor",
    description: "Cada lanche preparado na hora, com dedicação total.",
  },
];

export default function About() {
  return (
    <section id="sobre" className="py-24 bg-brand-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="font-body text-xs text-brand-accent uppercase tracking-[0.15em] font-semibold">
                Nossa história
              </span>
              <h2 className="font-display text-4xl lg:text-5xl text-brand-text leading-tight">
                Mais do que
                <br />
                um hambúrguer
              </h2>
            </div>

            <p className="font-body text-brand-muted text-lg leading-relaxed">
              Bem-vindo ao Seu Burguer, onde cada hambúrguer é uma experiência
              única. Nossa história começou com uma paixão simples: transformar
              o ato de comer em um momento memorável.
            </p>
            <p className="font-body text-brand-muted leading-relaxed">
              Aqui não servimos apenas hambúrgueres — criamos conexões através
              de sabores autênticos, ingredientes frescos e muito amor. Dos
              blends exclusivos de carnes aos combos vegetarianos
              surpreendentes, cada detalhe é pensado para encantar seu paladar.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              {[
                { label: "Anos de história", value: "5+" },
                { label: "Clientes felizes", value: "10k+" },
              ].map((s) => (
                <div key={s.label} className="space-y-1">
                  <p className="font-display text-4xl text-brand-accent">{s.value}</p>
                  <p className="font-body text-sm text-brand-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative rounded-3xl overflow-hidden bg-brand-surface-2 border border-brand-border h-64 flex items-center justify-center">
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  background:
                    "radial-gradient(ellipse at 30% 50%, #F97316 0%, transparent 60%)",
                }}
              />
              <Image
                src="/images/hamb-1.png"
                alt="Hamburger"
                fill
                className="object-cover select-none"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-brand-bg/80 backdrop-blur rounded-2xl p-4">
                <p className="font-body text-xs text-brand-muted">Localização</p>
                <p className="font-body text-sm text-brand-text font-medium">
                  Rio de Janeiro — RJ
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="bg-brand-surface-2 border border-brand-border rounded-2xl p-4 space-y-2 hover:border-brand-accent/40 transition-colors"
                >
                  <span className="text-2xl">{v.icon}</span>
                  <p className="font-body text-xs font-semibold text-brand-text">{v.title}</p>
                  <p className="font-body text-xs text-brand-muted leading-relaxed">{v.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
