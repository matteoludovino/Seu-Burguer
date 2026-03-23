import { CartItem } from "@/types";

const PHONE = "5521992185472";

export function formatPrice(price: number): string {
  return price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function buildWhatsAppMessage(
  items: CartItem[],
  address?: string
): string {
  const itemLines = items
    .map(
      (item) =>
        `• ${item.name} x${item.quantity} — ${formatPrice(item.price * item.quantity)}`
    )
    .join("\n");

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const message = [
    "🍔 *Pedido — Seu Burguer*",
    "",
    itemLines,
    "",
    `*Total: ${formatPrice(total)}*`,
    address ? `\n📍 Endereço: ${address}` : "",
  ]
    .join("\n")
    .trim();

  return message;
}

export function buildSingleItemWhatsApp(item: CartItem): string {
  const message = `🍔 Olá! Quero pedir:\n\n• ${item.name} x${item.quantity} — ${formatPrice(item.price * item.quantity)}\n\nPor favor, confirme a disponibilidade!`;
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

export function buildCartWhatsApp(
  items: CartItem[],
  address?: string
): string {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(buildWhatsAppMessage(items, address))}`;
}

export function isRestaurantOpen(): boolean {
  const now = new Date();
  const hour = now.getHours();
  return hour >= 18 && hour < 23;
}
