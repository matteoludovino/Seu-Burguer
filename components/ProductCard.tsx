"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/components/CartContext";
import { formatPrice } from "@/lib/whatsapp";
import { MenuItem } from "@/types";

interface ProductCardProps {
  item: MenuItem;
  variant?: "default" | "highlight";
}

export default function ProductCard({ item, variant = "default" }: ProductCardProps) {
  const { addItem, openCart } = useCart();
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  function handleAdd() {
    addItem(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  function handleAddAndOpen() {
    addItem(item);
    openCart();
  }

  if (variant === "highlight") {
    return (
      <div className="group relative bg-brand-surface border border-brand-border hover:border-brand-accent/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(249,115,22,0.1)] hover:-translate-y-1">
        {item.badge && (
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-brand-accent text-white text-xs font-body font-semibold px-3 py-1 rounded-full">
              {item.badge}
            </span>
          </div>
        )}
        {item.isNew && (
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-emerald-500 text-white text-xs font-body font-semibold px-3 py-1 rounded-full">
              Novo
            </span>
          </div>
        )}

        <div className="relative h-56 bg-brand-surface-2 flex items-center justify-center overflow-hidden">
          {!imgError ? (
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="text-8xl group-hover:scale-110 transition-transform duration-500">
              {item.category === "drink" ? "🥤" : "🍔"}
            </div>
          )}
        </div>

        <div className="p-6 space-y-3">
          <h3 className="font-display text-xl text-brand-text">{item.name}</h3>
          <p className="font-body text-sm text-brand-muted leading-relaxed line-clamp-2">
            {item.description}
          </p>
          <div className="flex items-center justify-between pt-2">
            <span className="font-display text-2xl text-brand-accent">
              {formatPrice(item.price)}
            </span>
            <button
              onClick={handleAddAndOpen}
              className="bg-brand-accent hover:bg-brand-accent-dark text-white font-body font-semibold text-sm px-5 py-2.5 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              Pedir agora
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex items-start gap-4 bg-brand-surface border border-brand-border hover:border-brand-accent/40 rounded-2xl p-4 transition-all duration-300 hover:bg-brand-surface-2">
      <div className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-brand-surface-2">
        {!imgError ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">
            {item.category === "drink" ? "🥤" : "🍔"}
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0 space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-body font-semibold text-brand-text">{item.name}</h3>
              {item.badge && (
                <span className="text-[10px] font-body font-semibold bg-brand-accent/20 text-brand-accent px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
              {item.isNew && (
                <span className="text-[10px] font-body font-semibold bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">
                  Novo
                </span>
              )}
            </div>
            <p className="font-body text-xs text-brand-muted leading-relaxed line-clamp-2 mt-0.5">
              {item.description}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="font-display text-lg text-brand-accent">{formatPrice(item.price)}</span>
          <button
            onClick={handleAdd}
            className={`flex items-center gap-2 font-body text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-200 ${
              added
                ? "bg-green-500 text-white scale-95"
                : "bg-brand-surface-2 border border-brand-border text-brand-text hover:border-brand-accent hover:text-brand-accent"
            }`}
          >
            {added ? (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                Adicionado!
              </>
            ) : (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Adicionar
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
