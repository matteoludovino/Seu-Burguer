"use client";

import { useState } from "react";
import { menuItems, categories } from "@/data/menu";
import ProductCard from "@/components/ProductCard";

type CategoryId = (typeof categories)[number]["id"];

export default function Menu() {
  const [active, setActive] = useState<CategoryId>("all");

  const filtered =
    active === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === active);

  return (
    <section id="cardapio" className="py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <span className="font-body text-xs text-brand-accent uppercase tracking-[0.15em] font-semibold">
            Cardápio completo
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-brand-text">
            Escolha o seu
          </h2>
          <p className="font-body text-brand-muted max-w-md mx-auto">
            Ingredientes frescos selecionados diariamente. Imagens meramente ilustrativas.
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`font-body text-sm font-medium px-6 py-2.5 rounded-full border transition-all duration-200 ${
                active === cat.id
                  ? "bg-brand-accent border-brand-accent text-white"
                  : "bg-transparent border-brand-border text-brand-muted hover:border-brand-accent/50 hover:text-brand-text"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div
          key={active}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in"
        >
          {filtered.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <span className="text-5xl">🔍</span>
            <p className="font-body text-brand-muted mt-4">
              Nenhum item nesta categoria.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
