export type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  gallery?: string[];
  description: string;
  details: string[];
  sizes: string[];
  colors: string[];
  category: string;
  badge?: string;
  stock: "in-stock" | "low-stock" | "sold-out";
};

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
};

export type PaymentMethod = "cash-on-delivery" | "card";

export type CheckoutPayload = {
  customer: {
    name: string;
    phone: string;
    email: string;
  };
  delivery: {
    city: string;
    address: string;
    note?: string;
  };
  paymentMethod: PaymentMethod;
  items: CartItem[];
};
