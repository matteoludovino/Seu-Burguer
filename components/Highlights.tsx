import { highlights } from "@/data/menu";
import ProductCard from "@/components/ProductCard";

export default function Highlights() {
  return (
    <section id="destaques" className="py-24 bg-brand-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          <div className="space-y-3">
            <span className="font-body text-xs text-brand-accent uppercase tracking-[0.15em] font-semibold">
              Os mais pedidos
            </span>
            <h2 className="font-display text-4xl lg:text-5xl text-brand-text leading-tight">
              Destaques
              <br />
              <span className="text-brand-muted">da casa</span>
            </h2>
          </div>
          <a
            href="#cardapio"
            className="font-body text-sm text-brand-muted hover:text-brand-accent transition-colors underline underline-offset-4 shrink-0"
          >
            Ver cardápio completo →
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item) => (
            <ProductCard key={item.id} item={item} variant="highlight" />
          ))}
        </div>
      </div>
    </section>
  );
}
