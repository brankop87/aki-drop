"use client";

import Link from "next/link";
import { useCart } from "./cart-provider";
import { shopConfig } from "@/lib/shop/config";

export function SiteHeader() {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-black/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
        <Link href="/" className="leading-none text-white">
          <span className="block text-lg font-black uppercase tracking-normal">{shopConfig.name}</span>
          <span className="hidden text-[11px] font-bold uppercase text-zinc-500 sm:block">streetwear supply</span>
        </Link>

        <nav className="flex items-center gap-4 text-sm text-zinc-300 sm:gap-5">
          <Link href="/#shop" className="hover:text-white">
            Shop
          </Link>
          <Link href="/#drop" className="hover:text-white">
            Brand
          </Link>
          <Link
            href="/cart"
            className="rounded-md border border-lime-300 px-3 py-2 font-semibold text-lime-200 hover:bg-lime-300 hover:text-black"
          >
            Korpa ({count})
          </Link>
        </nav>
      </div>
    </header>
  );
}
