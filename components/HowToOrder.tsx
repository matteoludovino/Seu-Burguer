const steps = [
  {
    number: "01",
    icon: "📋",
    title: "Escolha seu lanche",
    description:
      "Navegue pelo cardápio e encontre o hambúrguer perfeito para o seu momento.",
  },
  {
    number: "02",
    icon: "🛒",
    title: "Adicione ao carrinho",
    description:
      "Selecione os itens desejados e ajuste as quantidades no seu carrinho.",
  },
  {
    number: "03",
    icon: "💬",
    title: "Confirme no WhatsApp",
    description:
      "Finalize o pedido via WhatsApp com endereço de entrega. Simples e rápido!",
  },
];

export default function HowToOrder() {
  return (
    <section className="py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <span className="font-body text-xs text-brand-accent uppercase tracking-[0.15em] font-semibold">
            É simples assim
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-brand-text">
            Como pedir
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-8 left-[calc(16.66%+24px)] right-[calc(16.66%+24px)] h-px border-t border-dashed border-brand-border" />

          {steps.map((step, i) => (
            <div key={step.number} className="relative text-center space-y-4 group">
              <div className="relative inline-flex items-center justify-center">
                <div className="w-16 h-16 rounded-2xl bg-brand-surface border border-brand-border group-hover:border-brand-accent/50 flex items-center justify-center text-3xl transition-colors duration-300">
                  {step.icon}
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-brand-accent text-white text-xs font-bold font-body flex items-center justify-center">
                  {i + 1}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-xl text-brand-text">{step.title}</h3>
                <p className="font-body text-sm text-brand-muted leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="#cardapio"
            className="inline-flex items-center gap-3 bg-brand-accent hover:bg-brand-accent-dark text-white font-body font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:scale-[1.02]"
          >
            Começar a pedir
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
