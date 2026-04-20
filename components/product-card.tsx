import Link from "next/link";
import { formatPrice } from "@/lib/shop/config";
import { Product } from "@/lib/shop/types";

function stockLabel(stock: Product["stock"]) {
  if (stock === "low-stock") return "Malo ostalo";
  if (stock === "sold-out") return "Rasprodato";
  return "Na stanju";
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block overflow-hidden rounded-md border border-zinc-800 bg-zinc-950 transition hover:-translate-y-1 hover:border-lime-300"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105 group-hover:grayscale"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/70 p-3 text-xs font-black uppercase backdrop-blur">
          <span className="text-lime-200">{stockLabel(product.stock)}</span>
          <span className="text-zinc-200">{product.category}</span>
        </div>
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-md bg-red-500 px-3 py-2 text-xs font-black uppercase text-white">
            {product.badge}
          </span>
        ) : null}
      </div>
      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-2xl font-black uppercase leading-none text-white">{product.name}</h3>
          <p className="mt-2 text-sm leading-6 text-zinc-400">{product.tagline}</p>
        </div>
        <div className="flex items-end justify-between gap-4 border-t border-zinc-800 pt-4">
          <p className="text-xl font-black text-white">{formatPrice(product.price)}</p>
          <span className="text-sm font-black uppercase text-lime-200">Otvori</span>
        </div>
      </div>
    </Link>
  );
}
