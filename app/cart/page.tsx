"use client";

import Link from "next/link";
import { getItemKey, useCart } from "@/components/cart-provider";
import { formatPrice, shopConfig } from "@/lib/shop/config";

export default function CartPage() {
  const { items, subtotal, removeItem, updateQuantity } = useCart();
  const shipping = subtotal >= shopConfig.freeShippingThreshold || subtotal === 0 ? 0 : 390;
  const total = subtotal + shipping;

  return (
    <main className="min-h-screen bg-black px-5 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase text-lime-200">Korpa</p>
            <h1 className="mt-2 text-5xl font-black">Spremno za narucivanje</h1>
          </div>
          <Link href="/#shop" className="text-sm font-bold text-zinc-300 hover:text-white">
            Nastavi kupovinu
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="border border-zinc-800 p-8">
            <p className="text-xl font-bold">Korpa je prazna.</p>
            <Link
              href="/#shop"
              className="mt-6 inline-block rounded-md bg-lime-300 px-5 py-3 text-sm font-black uppercase text-black"
            >
              Pogledaj drop
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              {items.map((item) => {
                const key = getItemKey(item);

                return (
                  <article key={key} className="grid gap-4 border border-zinc-800 p-4 sm:grid-cols-[120px_1fr]">
                    <img src={item.image} alt={item.name} className="aspect-square w-full rounded-md object-cover" />
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h2 className="text-xl font-black">{item.name}</h2>
                        <p className="text-sm text-zinc-400">{item.size} / {item.color}</p>
                        <p className="mt-2 font-bold">{formatPrice(item.price)}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <input
                          aria-label={`Kolicina za ${item.name}`}
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(event) => updateQuantity(key, Number(event.target.value))}
                          className="w-20 rounded-md border border-zinc-700 bg-black px-3 py-2 text-white"
                        />
                        <button
                          type="button"
                          onClick={() => removeItem(key)}
                          className="rounded-md border border-red-400 px-3 py-2 text-sm font-bold text-red-200 hover:bg-red-500 hover:text-white"
                        >
                          Ukloni
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <aside className="h-fit border border-zinc-800 p-5">
              <h2 className="text-2xl font-black">Pregled</h2>
              <div className="mt-5 space-y-3 text-sm text-zinc-300">
                <div className="flex justify-between"><span>Proizvodi</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between"><span>Dostava</span><span>{shipping ? formatPrice(shipping) : "Besplatno"}</span></div>
                <div className="flex justify-between border-t border-zinc-800 pt-4 text-lg font-black text-white"><span>Ukupno</span><span>{formatPrice(total)}</span></div>
              </div>
              <Link
                href="/checkout"
                className="mt-6 block rounded-md bg-lime-300 px-5 py-4 text-center text-sm font-black uppercase text-black hover:bg-white"
              >
                Naruci pouzecem
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
