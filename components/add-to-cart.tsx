"use client";

import { useState } from "react";
import { useCart } from "./cart-provider";
import { Product } from "@/lib/shop/types";

export function AddToCart({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [size, setSize] = useState(product.sizes[0] ?? "OS");
  const [color, setColor] = useState(product.colors[0] ?? "Black");
  const [added, setAdded] = useState(false);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold text-zinc-300">
          Velicina
          <select
            value={size}
            onChange={(event) => setSize(event.target.value)}
            className="w-full rounded-md border border-zinc-700 bg-black px-3 py-3 text-white"
          >
            {product.sizes.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-sm font-semibold text-zinc-300">
          Boja
          <select
            value={color}
            onChange={(event) => setColor(event.target.value)}
            className="w-full rounded-md border border-zinc-700 bg-black px-3 py-3 text-white"
          >
            {product.colors.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>

      <button
        type="button"
        onClick={() => {
          addItem({ product, size, color });
          setAdded(true);
          window.setTimeout(() => setAdded(false), 1800);
        }}
        className="w-full rounded-md bg-lime-300 px-6 py-4 text-sm font-black uppercase text-black hover:bg-white"
      >
        {added ? "Dodato u korpu" : "Dodaj u korpu"}
      </button>
    </div>
  );
}
