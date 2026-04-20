import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { ProductCard } from "@/components/product-card";
import { formatPrice } from "@/lib/shop/config";
import { getProduct, getProducts } from "@/lib/shop/provider";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) notFound();

  const related = (await getProducts())
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 2);

  return (
    <main className="bg-black text-white">
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="grid gap-4 sm:grid-cols-[1fr_0.48fr]">
          <div className="aspect-[4/5] overflow-hidden rounded-md bg-zinc-900">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          </div>
          <div className="grid gap-4">
            {(product.gallery ?? [product.image]).slice(0, 2).map((image) => (
              <div key={image} className="aspect-square overflow-hidden rounded-md bg-zinc-900">
                <img src={image} alt={product.name} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <Link href="/#shop" className="text-sm font-bold text-lime-200 hover:text-white">
            Nazad na shop
          </Link>
          <div className="mt-6 space-y-5">
            <div>
              <p className="text-sm font-bold uppercase text-red-300">{product.category}</p>
              <h1 className="mt-2 text-5xl font-black uppercase leading-none">{product.name}</h1>
              <p className="mt-3 text-lg text-zinc-300">{product.tagline}</p>
            </div>

            <div className="flex items-center gap-3">
              <p className="text-3xl font-black">{formatPrice(product.price)}</p>
              {product.compareAtPrice ? (
                <p className="text-zinc-500 line-through">{formatPrice(product.compareAtPrice)}</p>
              ) : null}
            </div>

            <p className="text-zinc-300">{product.description}</p>

            <AddToCart product={product} />

            <div className="grid gap-2 border-t border-zinc-800 pt-6 text-sm text-zinc-300">
              {product.details.map((detail) => (
                <p key={detail}>+ {detail}</p>
              ))}
              <p>+ Online narudzbina, placanje pouzecem</p>
            </div>
          </div>
        </div>
      </section>

      {related.length ? (
        <section className="border-t border-zinc-800 px-5 py-14">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-6 text-3xl font-black">Jos iz iste price</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
