import { MenuItem } from "@/types";

export const menuItems: MenuItem[] = [
  {
    id: "lil-burguer",
    name: "Lil Burguer",
    description:
      "O clássico que conquista. Blend artesanal 120g, queijo prato derretido, alface crocante e nosso molho especial da casa.",
    price: 10.9,
    image: "/images/hamb-1.png",
    category: "burger",
  },
  {
    id: "hulk-burger",
    name: "Hulk Burger",
    description:
      "Para quem tem fome de verdade. Blend 150g, duplo cheddar, jalapeño, cebola crispy e molho picante artesanal.",
    price: 15.9,
    image: "/images/hamb-2.png",
    category: "burger",
    isHighlight: true,
    badge: "Mais Pedido",
  },
  {
    id: "pipo-burguer",
    name: "Pipo Burguer",
    description:
      "A estrela da casa. Blend especial 150g, bacon artesanal crocante, brie fundido e geleia de pimenta.",
    price: 18.9,
    image: "/images/hamb-3.png",
    category: "burger",
    isHighlight: true,
    badge: "Favorito",
  },
  {
    id: "sb-chicken",
    name: "SB Chicken",
    description:
      "Frango empanado crocante, maionese temperada, queijo prato e picles artesanal. Crocante por fora, suculento por dentro.",
    price: 19.9,
    image: "/images/hamb-4.png",
    category: "burger",
  },
  {
    id: "duplo-burguer",
    name: "Duplo Burguer",
    description:
      "Dois blends de 120g, duplo queijo americano, molho especial, cebola caramelizada e picles crocante.",
    price: 34.9,
    image: "/images/hamb-5.png",
    category: "burger",
    isHighlight: true,
    badge: "Premium",
  },
  {
    id: "sb-chicken-duplo",
    name: "SB Chicken Duplo",
    description:
      "Duplo frango empanado, duplo queijo, alface, tomate e nosso molho exclusivo. O melhor do frango, em dobro.",
    price: 29.9,
    image: "/images/hamb-6.png",
    category: "burger",
  },
  {
    id: "veggie-supremo",
    name: "Veggie Supremo",
    description:
      "Hambúrguer de grão-de-bico e beterraba, queijo brie, rúcula, tomate confit e molho tahine. Incrível demais para ser veggie.",
    price: 24.9,
    image: "/images/hamb-7.png",
    category: "burger",
    isNew: true,
  },
  {
    id: "sb-burguer",
    name: "SB Burguer",
    description:
      "Nossa obra-prima. Blend wagyu 180g, foie gras, trufa negra ralada, queijo gruyère e brioche artesanal. Uma experiência única.",
    price: 39.9,
    image: "/images/hamb-8.png",
    category: "burger",
    badge: "Chef's Choice",
  },
  {
    id: "coca-cola",
    name: "Coca-Cola",
    description: "Lata 350ml gelada.",
    price: 5.0,
    image: "/images/coca.png",
    category: "drink",
  },
  {
    id: "guarana-antartica",
    name: "Guaraná Antártica",
    description: "Lata 350ml gelada.",
    price: 5.0,
    image: "/images/guarana.png",
    category: "drink",
  },
  {
    id: "fanta-laranja",
    name: "Fanta Laranja",
    description: "Lata 350ml gelada.",
    price: 5.0,
    image: "/images/laranja.png",
    category: "drink",
  },
  {
    id: "fanta-uva",
    name: "Fanta Uva",
    description: "Lata 350ml gelada.",
    price: 5.0,
    image: "/images/uva.png",
    category: "drink",
  },
];

export const categories = [
  { id: "all", label: "Todos" },
  { id: "burger", label: "Hambúrgueres" },
  { id: "drink", label: "Bebidas" },
] as const;

export const highlights = menuItems.filter((item) => item.isHighlight);
