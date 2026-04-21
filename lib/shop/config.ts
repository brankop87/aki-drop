export const shopConfig = {
  name: "AKI DROP",
  signature: "Powered by Petkovic Solutions",
  signatureUrl: "https://petkovicsolutions.com/",
  phone: "+381 60 000 0000",
  instagram: "@aki.drop",
  freeShippingThreshold: 9000,
  currency: "RSD",
  paymentMethods: {
    active: ["cash-on-delivery"],
    planned: ["card"],
  },
  delivery: {
    label: "Pouzece",
    note: "Narudzbina ide kroz sajt, placanje kuriru pri preuzimanju.",
  },
};

export function formatPrice(value: number) {
  return new Intl.NumberFormat("sr-RS", {
    maximumFractionDigits: 0,
    style: "currency",
    currency: shopConfig.currency,
  }).format(value);
}
