"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/CartContext";
import { buildCartWhatsApp, formatPrice, isRestaurantOpen } from "@/lib/whatsapp";

export default function CartDrawer() {
  const { items, removeItem, updateQuantity, clearCart, total, count, isOpen, closeCart } =
    useCart();
  const [address, setAddress] = useState("");
  const [addressError, setAddressError] = useState(false);
  const [closedError, setClosedError] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  function handleCheckout() {
    if (!isRestaurantOpen()) {
      setClosedError(true);
      setTimeout(() => setClosedError(false), 3000);
      return;
    }
    if (items.length === 0) return;
    if (!address.trim()) {
      setAddressError(true);
      return;
    }
    const link = buildCartWhatsApp(items, address);
    window.open(link, "_blank");
    clearCart();
    setAddress("");
    closeCart();
  }

  return (
    <>
      <div
        ref={overlayRef}
        onClick={closeCart}
        className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-brand-surface z-50 flex flex-col shadow-2xl transition-transform duration-400 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-brand-border">
          <h2 className="font-display text-2xl text-brand-text">Meu Carrinho</h2>
          <button
            onClick={closeCart}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-brand-surface-2 text-brand-muted hover:text-brand-text transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-brand-muted">
              <span className="text-6xl">🛒</span>
              <p className="font-body">Seu carrinho está vazio</p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 bg-brand-surface-2 rounded-xl p-4"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-body font-semibold text-brand-text truncate">{item.name}</p>
                  <p className="font-body text-sm text-brand-accent font-medium">
                    {formatPrice(item.price)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-full bg-brand-border text-brand-text hover:bg-brand-accent hover:text-white transition-colors text-sm font-bold"
                  >
                    −
                  </button>
                  <span className="font-body text-brand-text w-5 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-full bg-brand-border text-brand-text hover:bg-brand-accent hover:text-white transition-colors text-sm font-bold"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="text-brand-muted hover:text-red-400 transition-colors ml-1"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-brand-border space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-body text-brand-muted">Total</span>
              <span className="font-display text-2xl text-brand-text">{formatPrice(total)}</span>
            </div>

            <div className="space-y-2">
              <label className="font-body text-sm text-brand-muted">Endereço de entrega</label>
              <input
                type="text"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  setAddressError(false);
                }}
                placeholder="Rua, número, bairro..."
                className={`w-full bg-brand-surface-2 border rounded-xl px-4 py-3 text-brand-text font-body text-sm placeholder-brand-muted/50 outline-none focus:border-brand-accent transition-colors ${
                  addressError ? "border-red-500" : "border-brand-border"
                }`}
              />
              {addressError && (
                <p className="text-red-400 text-xs font-body">Por favor, informe o endereço.</p>
              )}
            </div>

            {closedError && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                <p className="text-red-400 text-sm font-body">
                  🕐 Estamos fechados agora. Abrimos das 18h às 23h.
                </p>
              </div>
            )}

            <button
              onClick={handleCheckout}
              className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-body font-semibold py-4 rounded-xl flex items-center justify-center gap-3 transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.524 5.85L.057 23.688c-.084.311.22.614.53.531l5.877-1.453A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.917 0-3.717-.497-5.279-1.367l-.379-.218-3.934.972.999-3.848-.239-.388A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              Finalizar pelo WhatsApp
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
