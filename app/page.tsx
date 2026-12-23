import HeroCarousel from "@/components/hero-carousel";
import PurchaseButton from "@/components/purchase-button";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import Image from "next/image";
import { collectionData } from "@/data/collections";
import { storeLinks } from "@/data/products";

const ornamentBase =
  "pointer-events-none absolute z-0 select-none object-contain";

const ornaments = [
  {
    src: "/ornaments/ornament3.svg",
    width: 98,
    height: 140,
    className:
      "-left-5 top-5 h-20 w-auto min-[701px]:-left-1 min-[701px]:top-8 min-[701px]:h-32",
  },
  {
    src: "/ornaments/ornament2.png",
    width: 80,
    height: 69,
    className:
      "left-3 top-[62%] w-14 opacity-80 min-[701px]:left-[8%] min-[701px]:w-21",
  },
  {
    src: "/ornaments/ornament1.svg",
    width: 104,
    height: 198,
    className:
      "-right-15 top-[48%] hidden opacity-90 min-[701px]:-right-11 min-[701px]:top-[38%] min-[701px]:block min-[701px]:w-56",
  },
];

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
          <p className="mt-3 text-center text-xs uppercase tracking-wider">
            {collection.name}
          </p>
          <h4 className="mt-1 text-center text-sm font-medium max-[700px]:text-xs max-[700px]:leading-snug">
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
        <section
          id="punchline"
          className="relative isolate flex min-h-112 flex-col items-center justify-center overflow-hidden px-4 py-18 text-center max-[700px]:min-h-92 max-[700px]:py-13"
        >
          {ornaments.map(({ src, width, height, className }) => (
            <Image
              key={src}
              alt=""
              aria-hidden="true"
              className={`${ornamentBase} ${className}`}
              height={height}
              src={src}
              width={width}
            />
          ))}

          <div className="relative z-10 flex w-full flex-col items-center gap-4 font-(family-name:--font-dm-sans)">
            <p className="mx-auto max-w-2xl text-lg italic leading-relaxed max-[700px]:max-w-sm max-[700px]:text-xl">
              Serving nostalgic Y2K heat. Limited drops, maximum attitude, grab
              your fit before it’s gone.
            </p>
            <p className="text-sm font-bold max-[700px]:mb-2.5 max-[700px]:mt-5">
              Order via:
            </p>
            <div className="flex justify-center gap-8 mt-1 max-[700px]:w-full max-[700px]:flex-col max-[700px]:gap-2">
              {[
                {
                  kind: "whatsapp" as const,
                  href: storeLinks.whatsapp,
                  bg: "bg-[#050405]",
                },
                {
                  kind: "shopee" as const,
                  href: storeLinks.shopee,
                  bg: "bg-[#ed3493]",
                },
              ].map(({ kind, href, bg }) => (
                <PurchaseButton
                  key={kind}
                  className={`${bg} max-[700px]:w-full`}
                  href={href}
                  kind={kind}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          id="items"
          className="mx-auto w-[min(calc(100%-3rem),72rem)] pb-8 pt-2.5 max-[700px]:w-[calc(100%-2rem)] max-[700px]:pt-0"
        >
          <div className="mb-8 flex items-center justify-between max-[700px]:mb-5">
            <h2 className="m-0 text-2xl font-semibold tracking-tight max-[700px]:text-base">
              ITEMS by COLLECTIONS
            </h2>
          </div>
          <div className="flex flex-col gap-22 max-[700px]:gap-12">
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
          className="mx-auto mb-22 mt-14 w-[min(calc(100%-3rem),72rem)] max-[700px]:mb-14 max-[700px]:mt-10 max-[700px]:w-[calc(100%-2rem)]"
          id="lookbook"
        >
          <Lookbook />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
