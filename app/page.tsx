import HeroCarousel from "@/components/hero-carousel";
import PurchaseButton from "@/components/purchase-button";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { collectionData } from "@/data/collections";
import { storeLinks } from "@/data/products";

function CollectionSection({
  collection,
  index,
}: {
  collection: (typeof collectionData)[number];
  index: number;
}) {
  const poster = (
    <div
      aria-label={`Placeholder poster koleksi ${collection.name}`}
      className={`collection-poster aspect-square ${collection.posterColor}`}
      data-asset={collection.posterAsset}
      role="img"
    />
  );

  return (
    <section
      aria-labelledby={`collection-${index}`}
      className="collection-row"
    >
      <h3 id={`collection-${index}`} className="sr-only">
        {collection.name}
      </h3>
      {index % 2 === 0 && <div className="collection-poster-wrap">{poster}</div>}
      {collection.products.map((product, productIndex) => (
        <article
          className="collection-product"
          key={`${collection.name}-${productIndex}`}
        >
          <div
            aria-label={`Placeholder foto ${product.name}`}
            className={`aspect-square ${product.color}`}
            data-asset={product.asset}
            role="img"
          />
          <p className="mt-3 text-center text-xs uppercase tracking-[0.08em]">
            {collection.name}
          </p>
          <h4 className="mt-1 text-center text-sm font-medium">
            {product.name}
          </h4>
          <p className="mt-1 text-center text-xs text-neutral-500">
            Rp 0000,00
          </p>
        </article>
      ))}
      {index % 2 === 1 && <div className="collection-poster-wrap">{poster}</div>}
    </section>
  );
}

function Lookbook() {
  return (
    <section aria-label="Lookbook" className="lookbook-grid">
      <div className="lookbook-column">
        <div className="aspect-[1.14] bg-[#f5dbe7]" />
        <div className="aspect-[1.14] bg-[#d9d9d9]" />
      </div>
      <div className="lookbook-column">
        <div className="grid grid-cols-2">
          <div className="aspect-square bg-[#d9d9d9]" />
          <div className="aspect-square bg-[#d9d9d9]" />
        </div>
        <div className="aspect-[1.14] bg-[#d9d9d9]" />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroCarousel />
        <section className="hero-message">
          <p>
            Serving nostalgic Y2K heat. Limited drops, maximum attitude, grab
            your fit before it’s gone.
          </p>
          <p className="order-label">Order via:</p>
          <div className="hero-purchase-buttons">
            <PurchaseButton
              className="purchase-button whatsapp-button"
              href={storeLinks.whatsapp}
              kind="whatsapp"
            />
            <PurchaseButton
              className="purchase-button shopee-button"
              href={storeLinks.shopee}
              kind="shopee"
            />
          </div>
        </section>

        <section id="items" className="collections-section">
          <div className="collections-heading">
            <h2>ITEMS BY COLLECTIONS</h2>
            <button type="button" className="filter-sort">
              FILTER AND SORT <span aria-hidden="true">⌄</span>
            </button>
          </div>
          <div className="collections-list">
            {collectionData.map((collection, index) => (
              <CollectionSection
                collection={collection}
                index={index}
                key={collection.name}
              />
            ))}
          </div>
        </section>
        <div className="lookbook-wrap" id="lookbook">
          <Lookbook />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
