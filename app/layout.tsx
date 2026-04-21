import type { Metadata } from "next";
import Link from "next/link";
import { CartProvider } from "@/components/cart-provider";
import { SiteHeader } from "@/components/site-header";
import { shopConfig } from "@/lib/shop/config";
import "./globals.css";

export const metadata: Metadata = {
  title: `${shopConfig.name} | Streetwear drop`,
  description: "Limitirani streetwear shop sa online narucivanjem i placanjem pouzecem.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr" className="h-full antialiased">
      <body className="min-h-full bg-black text-white">
        <CartProvider>
          <SiteHeader />
          {children}
          <footer className="border-t border-zinc-800 bg-black px-5 py-10 text-sm text-zinc-400">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p>{shopConfig.name} / dropovi koji nestaju brzo.</p>
                <Link
                  href={shopConfig.signatureUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500 transition hover:text-zinc-300"
                >
                  {shopConfig.signature}
                </Link>
              </div>
              <p>{shopConfig.instagram} / {shopConfig.phone}</p>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
