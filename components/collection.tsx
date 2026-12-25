import { collectionData } from "@/data/collections";

export default function CollectionSection({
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
      className="grid grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)_minmax(0,1fr)] items-start gap-5 max-[700px]:grid-cols-2 max-[700px]:gap-x-3 max-[700px]:gap-y-0"
    >
      <h3
        id={`collection-${index}`}
        className="sr-only max-[700px]:not-sr-only max-[700px]:col-span-full max-[700px]:order-first max-[700px]:mb-[2px] max-[700px]:text-[16px] max-[700px]:font-semibold max-[700px]:leading-[30px] max-[700px]:text-[#ED3493]"
      >
        {collection.mobileHeading}
      </h3>
      {index % 2 === 0 && (
        <div className="min-w-0 max-[700px]:hidden">{poster}</div>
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
        <div className="min-w-0 max-[700px]:hidden">{poster}</div>
      )}
    </section>
  );
}
