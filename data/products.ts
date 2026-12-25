import { collectionData } from "@/data/collections";

export type Product = {
  slug: string;
  title: string;
  price: string;
  category: string;
  gallery: readonly string[];
  purchaseUrls: {
    whatsapp: string | null;
    shopee: string | null;
  };
};

export const storeLinks = {
  whatsapp: "https://wa.me/6281234567890", // atau "#" untuk testing
  shopee: "https://shopee.co.id/namatoko", // atau "#" untuk testing
};

const collectionProducts = collectionData.reduce<Record<string, Product>>(
  (items, collection) => {
    for (const product of collection.products) {
      items[product.slug] = {
        slug: product.slug,
        title: product.name,
        price: "Rp 0000,00",
        category: collection.name.toUpperCase(),
        gallery: ["01", "02", "03", "04"],
        purchaseUrls: storeLinks,
      };
    }

    return items;
  },
  {},
);

export const products: Record<string, Product> = {
  "the-invisible-charlie-kirk-t-shirt-white": {
    slug: "the-invisible-charlie-kirk-t-shirt-white",
    title: "The Invisible Charlie Kirk T-Shirt - White",
    price: "Rp 200.000",
    category: "TOPS / CATEGORY #1",
    gallery: ["01", "02", "03", "04"],
    purchaseUrls: storeLinks,
  },
  ...collectionProducts,
};
