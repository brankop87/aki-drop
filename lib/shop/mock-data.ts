import { Product } from "./types";

export const products: Product[] = [
  {
    id: "1",
    slug: "void-tee",
    name: "VOID TEE",
    tagline: "Majica za one koji ne nose tudji ukus.",
    price: 3900,
    compareAtPrice: 4600,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "Teska pamucna majica, cist kroj i print koji radi tiho, ali ostaje u glavi.",
    details: ["240gsm pamuk", "Oversized fit", "Stampani vratni label", "Limitirana serija"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Bone"],
    category: "T-shirts",
    badge: "Drop 01",
    stock: "in-stock",
  },
  {
    id: "2",
    slug: "core-hoodie",
    name: "CORE HOODIE",
    tagline: "Kapuljaca, tezina, miran stav.",
    price: 7900,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "Mekan, tezak duks sa diskretnim vezom. Napravljen za hladne veceri i dugo nosenje.",
    details: ["Cotton fleece", "Metalni krajevi pertli", "Dzep kengur", "Vez na grudima"],
    sizes: ["M", "L", "XL"],
    colors: ["Washed black", "Ash"],
    category: "Hoodies",
    badge: "Najtrazenije",
    stock: "low-stock",
  },
  {
    id: "3",
    slug: "signal-cap",
    name: "SIGNAL CAP",
    tagline: "Mali detalj, dobar nemir.",
    price: 2900,
    image:
      "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=1200&q=85",
    description:
      "Plitka kapa sa zakrivljenim siltom, podesiva pozadi i dovoljno cista da ide uz sve.",
    details: ["6 panela", "Podesiva kopca", "Vez napred", "Jedna velicina"],
    sizes: ["OS"],
    colors: ["Black", "Graphite", "Red"],
    category: "Accessories",
    stock: "in-stock",
  },
];
