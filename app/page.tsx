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
      className={`aspect-square ${collection.posterColor}`}
      data-asset={collection.posterAsset}
      role="img"
    />
  );

  return (
    <section
      aria-labelledby={`collection-${index}`}
      className="grid grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)_minmax(0,1fr)] items-start gap-5 max-[700px]:grid-cols-2 max-[700px]:gap-3"
    >
      <h3 id={`collection-${index}`} className="sr-only">
        {collection.name}
      </h3>
      {index % 2 === 0 && (
        <div className="min-w-0 max-[700px]:order-first max-[700px]:col-span-full">
          {poster}
        </div>
      )}
      {collection.products.map((product, productIndex) => (
        <article
          className="min-w-0 max-[700px]:order-1"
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
          <h4 className="mt-1 text-center text-sm font-medium max-[700px]:text-xs max-[700px]:leading-[1.4]">
            {product.name}
          </h4>
          <p className="mt-1 text-center text-xs text-neutral-500 max-[700px]:text-[10px]">
            Rp 0000,00
          </p>
        </article>
      ))}
      {index % 2 === 1 && (
        <div className="min-w-0 max-[700px]:order-first max-[700px]:col-span-full">
          {poster}
        </div>
      )}
    </section>
  );
}

function Lookbook() {
  return (
    <section aria-label="Lookbook" className="grid grid-cols-2">
      <div className="flex min-w-0 flex-col">
        <div className="aspect-[1.14] bg-[#f5dbe7]" />
        <div className="aspect-[1.14] bg-[#d9d9d9]" />
      </div>
      <div className="flex min-w-0 flex-col">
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
        <section className="px-4 pb-[70px] pt-[33px] text-center max-[700px]:pb-[52px] max-[700px]:pt-[23px]">
          <p className="mx-auto max-w-[620px] font-[family-name:var(--font-dm-sans)] text-[15px] italic leading-[1.7] max-[700px]:max-w-[350px] max-[700px]:text-[13px] max-[700px]:leading-[1.65]">
            Serving nostalgic Y2K heat. Limited drops, maximum attitude, grab
            your fit before it’s gone.
          </p>
          <p className="mb-3 mt-[23px] font-[family-name:var(--font-dm-sans)] text-xs max-[700px]:mb-[10px] max-[700px]:mt-[19px]">
            Order via:
          </p>
          <div className="flex justify-center gap-3 max-[700px]:flex-col max-[700px]:gap-[9px]">
            <PurchaseButton
              className="bg-[#050405] max-[700px]:w-full"
              href={storeLinks.whatsapp}
              kind="whatsapp"
            />
            <PurchaseButton
              className="bg-[#ed3493] max-[700px]:w-full"
              href={storeLinks.shopee}
              kind="shopee"
            />
          </div>
        </section>

        <section
          id="items"
          className="mx-auto w-[min(calc(100%_-_48px),1140px)] pb-[30px] pt-[10px] max-[700px]:w-[calc(100%_-_32px)] max-[700px]:pt-0"
        >
          <div className="mb-[34px] flex items-center justify-between max-[700px]:mb-[22px]">
            <h2 className="m-0 text-[19px] font-bold tracking-[-0.035em] max-[700px]:text-[17px]">
              ITEMS BY COLLECTIONS
            </h2>
            <button
              className="border-0 bg-transparent py-[7px] font-[family-name:var(--font-dm-sans)] text-[10px] tracking-[0.06em] focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 max-[700px]:hidden"
              type="button"
            >
              FILTER AND SORT <span aria-hidden="true">⌄</span>
            </button>
          </div>
          <div className="flex flex-col gap-[88px] max-[700px]:gap-[46px]">
            {collectionData.map((collection, index) => (
              <CollectionSection
                collection={collection}
                index={index}
                key={collection.name}
              />
            ))}
          </div>
        </section>
        <div
          className="mx-auto mb-[90px] mt-[58px] w-[min(calc(100%_-_48px),1140px)] max-[700px]:mb-[58px] max-[700px]:mt-[42px] max-[700px]:w-[calc(100%_-_32px)]"
          id="lookbook"
        >
          <Lookbook />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
