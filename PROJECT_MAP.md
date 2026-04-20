# AKI DROP project map

Ovaj fajl je glavna mapa projekta. Kad nastavljamo rad, prvo pogledati ovo da znamo gde je sta i kako da ne pravimo haos.

## Stack

- Framework: Next.js App Router
- UI: React + Tailwind CSS
- Trenutni shop podaci: mock provider u `lib/shop`
- Planirani produkcioni shop: Shopify kao katalog, inventory, checkout i placanja
- Trenutni checkout: demo pouzece preko sajta, cuva potvrdu u browser `localStorage`

## Glavni folderi

- `app/`
  Next.js rute i stranice.

- `components/`
  Deljive UI i client komponente. Ovde stoje header, product card, cart provider i add-to-cart logika.

- `lib/shop/`
  Shop domen. Ovde treba da zivi sve sto zna za proizvode, valutu, checkout metode i buduci Shopify adapter.

- `public/`
  Staticki asseti. Trenutno skoro prazno/default. Kasnije ovde mogu ici lokalni brand asseti ako ne dolaze iz Shopify/CDN.

## Rute

- `app/page.tsx`
  Pocetna / landing shop stranica. Ovo je brand ulaz, drop prica i listing proizvoda.

- `app/product/[id]/page.tsx`
  Detalj proizvoda. Prima `slug` ili `id`, cita proizvod preko `getProduct()` iz `lib/shop/provider.ts`.

- `app/cart/page.tsx`
  Korpa. Client strana, koristi `CartProvider` i localStorage.

- `app/checkout/page.tsx`
  Demo checkout za pouzece. Trenutno pravi lokalni order kod i cuva order u localStorage.

- `app/layout.tsx`
  Root layout. Ukljucuje `CartProvider`, `SiteHeader` i footer.

- `app/globals.css`
  Globalni stilovi, Tailwind import, sistemski fontovi, selection i osnovni theme tokeni.

## Shop domen

- `lib/shop/types.ts`
  Tipovi za `Product`, `CartItem`, `PaymentMethod`, `CheckoutPayload`. Kad dodajemo Shopify, prvo uskladiti mapiranje na ove tipove.

- `lib/shop/mock-data.ts`
  Demo proizvodi. Sada je ovo jedini katalog.

- `lib/shop/provider.ts`
  Javni shop API za UI: `getProducts`, `getFeaturedProducts`, `getProduct`, `getCategories`.
  Pravilo: stranice i komponente treba da koriste provider, ne direktno `mock-data`.

- `lib/shop/config.ts`
  Naziv shopa, valuta, dostava, aktivna i planirana placanja, formatiranje cene.

## Komponente

- `components/cart-provider.tsx`
  Client state za korpu. Cuva stavke u localStorage pod kljucem `aki-drop-cart`.

- `components/site-header.tsx`
  Gornja navigacija i broj proizvoda u korpi.

- `components/product-card.tsx`
  Kartica proizvoda za listing i related sekcije.

- `components/add-to-cart.tsx`
  Izbor velicine/boje i dodavanje proizvoda u korpu.

## Plan za Shopify integraciju

Cilj je da UI ostane isti, a da se samo izmeni shop provider.

1. Dodati Shopify env varijable u `.env.local`:
   - `SHOPIFY_STORE_DOMAIN`
   - `SHOPIFY_STOREFRONT_ACCESS_TOKEN`

2. Dodati novi fajl, verovatno:
   - `lib/shop/shopify.ts`

3. U `lib/shop/shopify.ts` napraviti funkcije koje vracaju isti oblik kao trenutni `Product` tip.

4. U `lib/shop/provider.ts` prebaciti implementaciju sa `mock-data` na Shopify, ali zadrzati iste exported funkcije:
   - `getProducts()`
   - `getFeaturedProducts()`
   - `getProduct(slugOrId)`
   - `getCategories()`

5. Checkout kasnije moze ici u dva smera:
   - Shopify hosted checkout za kartice i placanja
   - custom order endpoint za pouzece, pa Shopify draft order/admin tok

## Pravila da projekat ostane sredjen

- Stranice ne treba da znaju da li proizvodi dolaze iz mock podataka ili Shopify-ja. Uvek ici preko `lib/shop/provider.ts`.
- Ne ubacivati checkout logiku direktno u product card ili product page. Korpa i checkout imaju svoje mesto.
- Ako dodajemo novu poslovnu logiku, prvo proveriti da li pripada u `lib/shop/`.
- Ako dodajemo novu UI stvar koja se ponavlja, staviti je u `components/`.
- Ne uvoditi bazu dok ne znamo tacno sta Shopify ne pokriva.
- Ne raditi veliki redesign bez provere `app/page.tsx`, `components/product-card.tsx` i `app/product/[id]/page.tsx` zajedno.

## Sledeci realni koraci

1. Zameniti placeholder tekstove i proizvode pravim nazivima brenda.
2. Nabaviti ili napraviti prave slike proizvoda.
3. Dodati Shopify Storefront API adapter.
4. Odabrati checkout tok: Shopify checkout za kartice, custom pouzece, ili oba.
5. Dodati osnovni SEO i Open Graph slike za deljenje.
6. Dodati admin/order tok tek kad bude jasno kako brat zeli da prima narudzbine.

## Komande

- Dev server: `npm.cmd run dev`
- Lint: `npm.cmd run lint`
- Build: `npm.cmd run build`

Napomena: na Windows PowerShell-u `npm run ...` moze biti blokiran zbog execution policy. Koristi `npm.cmd run ...`.
