import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import CartDrawer from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "Seu Burguer — Hambúrgueres Artesanais no Rio de Janeiro",
  description:
    "Hambúrgueres artesanais feitos com ingredientes frescos e muito amor. Rio de Janeiro — RJ. Aberto de segunda a domingo, das 18h às 23h.",
  keywords: [
    "hamburguer artesanal",
    "burger rio de janeiro",
    "seu burguer",
    "hamburgueria",
    "delivery hamburger rj",
  ],
  openGraph: {
    title: "Seu Burguer — Hambúrgueres Artesanais",
    description:
      "Aprecie cada mordida, celebre cada sabor. Hambúrgueres artesanais no Rio de Janeiro.",
    type: "website",
    locale: "pt_BR",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body
        style={{
          fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
        }}
      >
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
