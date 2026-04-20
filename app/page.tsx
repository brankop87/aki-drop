import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { formatPrice, shopConfig } from "@/lib/shop/config";
import { getCategories, getFeaturedProducts, getProducts } from "@/lib/shop/provider";

const proofPoints = [
  "Dropovi umesto gomile robe",
  "Pouzece sada, Shopify checkout kasnije",
  "Katalog odvojen od dizajna",
];

const brandCodes = [
  { label: "01", title: "Nema uniforme", text: "Komadi treba da izgledaju kao stav, ne kao kopija iz trznog centra." },
  { label: "02", title: "Malo, ali ostro", text: "Bolje tri dobra proizvoda nego dvadeset stvari koje niko ne pamti." },
  { label: "03", title: "Spremno za rast", text: "Danas mock podaci, sutra Shopify proizvodi, narudzbine i kartice." },
];

export default async function Home() {
  const [products, featuredProducts, categories] = await Promise.all([
    getProducts(),
    getFeaturedProducts(),
    getCategories(),
  ]);
  const heroProduct = featuredProducts[0];
  const spotlightProduct = featuredProducts[1] ?? heroProduct;

  return (
    <main className="bg-black text-white">
      <section className="relative min-h-[86vh] overflow-hidden border-b border-zinc-800">
        <img
          src={heroProduct.image}
          alt={heroProduct.name}
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_20%,rgba(190,242,100,0.24),transparent_30%),linear-gradient(90deg,#000_0%,rgba(0,0,0,0.78)_46%,rgba(0,0,0,0.28)_100%)]" />
        <div className="relative mx-auto grid min-h-[86vh] max-w-7xl content-end gap-10 px-5 pb-12 pt-24 lg:grid-cols-[1fr_360px] lg:items-end">
          <div>
            <p className="mb-5 w-fit rounded-md bg-red-500 px-3 py-2 text-xs font-black uppercase text-white">
              First drop / cod ready for Shopify
            </p>
            <h1 className="max-w-5xl text-5xl font-black uppercase leading-none text-white sm:text-7xl lg:text-8xl">
              Streetwear brand koji ne moli za paznju.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-zinc-200">
              Limitirani komadi, ostra vizuelna prica i kupovina koja radi odmah.
              Sad je mockup, ali struktura je spremna da Shopify preuzme katalog i placanje.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#shop"
                className="rounded-md bg-lime-300 px-6 py-4 text-sm font-black uppercase text-black hover:bg-white"
              >
                Udji u drop
              </Link>
              <Link
                href={`/product/${heroProduct.slug}`}
                className="rounded-md border border-white px-6 py-4 text-sm font-black uppercase text-white hover:bg-white hover:text-black"
              >
                {heroProduct.name} / {formatPrice(heroProduct.price)}
              </Link>
            </div>
          </div>

          <div className="border border-zinc-700 bg-black/55 p-5 backdrop-blur">
            <p className="text-xs font-black uppercase text-lime-200">Brand pulse</p>
            <div className="mt-5 grid gap-4">
              {proofPoints.map((point) => (
                <p key={point} className="border-b border-zinc-800 pb-4 text-lg font-black uppercase leading-tight last:border-b-0 last:pb-0">
                  {point}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-800 bg-lime-300 px-5 py-3 text-black">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 text-sm font-black uppercase">
          <span>{shopConfig.name}</span>
          <span>Limited stock</span>
          <span>Cash on delivery</span>
          <span>Shopify next</span>
        </div>
      </section>

      <section id="drop" className="border-b border-zinc-800 bg-zinc-950 px-5 py-14">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-bold uppercase text-red-300">Brand sistem</p>
            <h2 className="mt-2 max-w-xl text-4xl font-black uppercase leading-tight">
              Dovoljno drugacije da se pamti. Dovoljno cisto da se odrzava.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {brandCodes.map((item) => (
              <article key={item.label} className="border border-zinc-800 bg-black p-5">
                <p className="text-sm font-black text-lime-200">{item.label}</p>
                <h3 className="mt-5 text-xl font-black uppercase">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="shop" className="px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase text-lime-200">Shop</p>
              <h2 className="mt-2 text-4xl font-black uppercase">Prvi komadi</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <span key={category} className="rounded-md border border-zinc-700 px-3 py-2 text-sm text-zinc-300">
                  {category}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-800 bg-zinc-950 px-5 py-14">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="aspect-[16/11] overflow-hidden rounded-md bg-zinc-900">
            <img src={spotlightProduct.image} alt={spotlightProduct.name} className="h-full w-full object-cover" />
          </div>
          <div>
            <p className="text-sm font-bold uppercase text-red-300">Drop spotlight</p>
            <h2 className="mt-3 text-5xl font-black uppercase leading-none">{spotlightProduct.name}</h2>
            <p className="mt-5 max-w-xl text-lg text-zinc-300">{spotlightProduct.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <p className="text-3xl font-black">{formatPrice(spotlightProduct.price)}</p>
              <Link
                href={`/product/${spotlightProduct.slug}`}
                className="rounded-md bg-white px-5 py-3 text-sm font-black uppercase text-black hover:bg-lime-300"
              >
                Otvori proizvod
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-14">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          <div className="border border-zinc-800 p-5">
            <p className="text-sm font-black uppercase text-lime-200">Sada</p>
            <h3 className="mt-3 text-2xl font-black">Demo shop</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-400">Mock proizvodi, local cart i checkout potvrda za pouzece.</p>
          </div>
          <div className="border border-zinc-800 p-5">
            <p className="text-sm font-black uppercase text-lime-200">Sledece</p>
            <h3 className="mt-3 text-2xl font-black">Shopify katalog</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-400">Provider se menja, stranice ostaju iste. Shopify daje proizvode, slike i stanje.</p>
          </div>
          <div className="border border-zinc-800 p-5">
            <p className="text-sm font-black uppercase text-lime-200">Kasnije</p>
            <h3 className="mt-3 text-2xl font-black">Placanja i admin</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-400">Kartice, tracking i admin tok dodaju se bez cupanja trenutnog UI-ja.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
