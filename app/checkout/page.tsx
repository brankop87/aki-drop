"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { formatPrice, shopConfig } from "@/lib/shop/config";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [orderCode, setOrderCode] = useState<string | null>(null);
  const shipping = subtotal >= shopConfig.freeShippingThreshold || subtotal === 0 ? 0 : 390;
  const total = subtotal + shipping;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const order = {
      code: `AKI-${Date.now().toString().slice(-6)}`,
      customer: Object.fromEntries(formData.entries()),
      items,
      total,
      paymentMethod: "cash-on-delivery",
      createdAt: new Date().toISOString(),
    };

    window.localStorage.setItem(`aki-drop-order-${order.code}`, JSON.stringify(order));
    setOrderCode(order.code);
    clearCart();
  }

  if (orderCode) {
    return (
      <main className="min-h-screen bg-black px-5 py-16 text-white">
        <div className="mx-auto max-w-3xl border border-lime-300 p-8">
          <p className="text-sm font-bold uppercase text-lime-200">Narudzbina primljena</p>
          <h1 className="mt-3 text-5xl font-black">Kod: {orderCode}</h1>
          <p className="mt-4 text-zinc-300">
            Ovo je demo potvrda preko sajta. Sledeci korak je da se ova narudzbina salje
            u bazu, mejl, WhatsApp ili admin panel.
          </p>
          <Link
            href="/"
            className="mt-8 inline-block rounded-md bg-lime-300 px-5 py-3 text-sm font-black uppercase text-black"
          >
            Nazad na shop
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black px-5 py-10 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_380px]">
        <section>
          <p className="text-sm font-bold uppercase text-lime-200">Checkout</p>
          <h1 className="mt-2 text-5xl font-black">Pouzece preko sajta</h1>
          <p className="mt-4 max-w-2xl text-zinc-300">
            Upisi podatke za dostavu. Placanje karticom je planirano, ali trenutno je
            aktivno placanje kuriru pri preuzimanju.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold text-zinc-300">
                Ime i prezime
                <input required name="name" className="w-full rounded-md border border-zinc-700 bg-black px-4 py-3 text-white" />
              </label>
              <label className="space-y-2 text-sm font-semibold text-zinc-300">
                Telefon
                <input required name="phone" className="w-full rounded-md border border-zinc-700 bg-black px-4 py-3 text-white" />
              </label>
            </div>
            <label className="space-y-2 text-sm font-semibold text-zinc-300">
              Email
              <input type="email" name="email" className="w-full rounded-md border border-zinc-700 bg-black px-4 py-3 text-white" />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold text-zinc-300">
                Grad
                <input required name="city" className="w-full rounded-md border border-zinc-700 bg-black px-4 py-3 text-white" />
              </label>
              <label className="space-y-2 text-sm font-semibold text-zinc-300">
                Adresa
                <input required name="address" className="w-full rounded-md border border-zinc-700 bg-black px-4 py-3 text-white" />
              </label>
            </div>
            <label className="space-y-2 text-sm font-semibold text-zinc-300">
              Napomena
              <textarea name="note" rows={4} className="w-full rounded-md border border-zinc-700 bg-black px-4 py-3 text-white" />
            </label>

            <button
              type="submit"
              disabled={items.length === 0}
              className="rounded-md bg-lime-300 px-6 py-4 text-sm font-black uppercase text-black hover:bg-white disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400"
            >
              Potvrdi narudzbinu
            </button>
          </form>
        </section>

        <aside className="h-fit border border-zinc-800 p-5">
          <h2 className="text-2xl font-black">Narudzbina</h2>
          <div className="mt-5 space-y-4">
            {items.length === 0 ? (
              <p className="text-zinc-400">Korpa je prazna.</p>
            ) : (
              items.map((item) => (
                <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-3">
                  <img src={item.image} alt={item.name} className="h-16 w-16 rounded-md object-cover" />
                  <div className="flex-1 text-sm">
                    <p className="font-bold">{item.name}</p>
                    <p className="text-zinc-400">{item.quantity} x {item.size} / {item.color}</p>
                  </div>
                  <p className="text-sm font-bold">{formatPrice(item.price * item.quantity)}</p>
                </div>
              ))
            )}
          </div>
          <div className="mt-6 space-y-3 border-t border-zinc-800 pt-5 text-sm text-zinc-300">
            <div className="flex justify-between"><span>Proizvodi</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between"><span>Dostava</span><span>{shipping ? formatPrice(shipping) : "Besplatno"}</span></div>
            <div className="flex justify-between text-lg font-black text-white"><span>Ukupno</span><span>{formatPrice(total)}</span></div>
          </div>
        </aside>
      </div>
    </main>
  );
}
