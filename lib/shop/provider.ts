import { products } from "./mock-data";
import { Product } from "./types";

export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return products.filter((product) => product.stock !== "sold-out").slice(0, 3);
}

export async function getProduct(slugOrId: string): Promise<Product | undefined> {
  return products.find((product) => product.slug === slugOrId || product.id === slugOrId);
}

export async function getCategories(): Promise<string[]> {
  return Array.from(new Set(products.map((product) => product.category)));
}
