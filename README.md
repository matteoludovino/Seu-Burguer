# 🍔 Seu Burguer — Landing Page

Redesign completo da landing page da hamburgueria **Seu Burguer**, construído com Next.js 15, TypeScript e TailwindCSS.

## Stack

- **Next.js 15.2.8** — App Router, Server & Client Components
- **TypeScript** — tipagem completa
- **TailwindCSS** — design system customizado
- **Google Fonts** — Playfair Display + DM Sans

## Funcionalidades

- ✅ Hero com status aberto/fechado em tempo real
- ✅ Seção de destaques (mais pedidos)
- ✅ Cardápio completo com filtro por categoria
- ✅ Carrinho lateral com gerenciamento de quantidades
- ✅ Checkout via WhatsApp (link direto com mensagem formatada)
- ✅ Validação de horário de funcionamento
- ✅ Design responsivo — mobile-first
- ✅ SEO básico via Next.js Metadata API
- ✅ Animações CSS e micro-interações

## Estrutura

```
seu-burguer/
├── app/
│   ├── globals.css       # Reset, fontes, variáveis
│   ├── layout.tsx        # Root layout com metadata e providers
│   └── page.tsx          # Página principal
├── components/
│   ├── CartContext.tsx   # Contexto global do carrinho (useReducer)
│   ├── CartDrawer.tsx    # Gaveta lateral do carrinho
│   ├── Header.tsx        # Navegação fixa + menu mobile
│   ├── Hero.tsx          # Seção hero
│   ├── Highlights.tsx    # Destaques da casa
│   ├── Menu.tsx          # Cardápio com filtro
│   ├── ProductCard.tsx   # Card de produto (2 variantes)
│   ├── HowToOrder.tsx    # Como pedir (passo a passo)
│   ├── About.tsx         # Sobre a hamburgueria
│   ├── Contact.tsx       # Contato e redes sociais
│   └── Footer.tsx        # Rodapé
├── data/
│   └── menu.ts           # Dados do cardápio (mock)
├── hooks/
│   └── useScrollAnimation.ts
├── lib/
│   └── whatsapp.ts       # Utilitários de formatação e link WA
├── types/
│   └── index.ts          # Tipos globais
└── public/
    └── images/           # Imagens dos produtos
```

## Como rodar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Personalização

- **Telefone WhatsApp:** edite a constante `PHONE` em `lib/whatsapp.ts`
- **Cardápio:** edite `data/menu.ts`
- **Cores:** edite `tailwind.config.ts` na seção `colors.brand`
- **Horário:** edite `isRestaurantOpen()` em `lib/whatsapp.ts`
