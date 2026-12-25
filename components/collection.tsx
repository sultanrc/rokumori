import Link from "next/link";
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
      className={`grid ${
        index % 2 === 0
          ? "grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)_minmax(0,1fr)]"
          : "grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.42fr)]"
      } items-start gap-5 max-[701px]:grid-cols-2 max-[701px]:gap-x-3 max-[701px]:gap-y-0`}
    >
      <h3
        id={`collection-${index}`}
        className="sr-only max-[701px]:not-sr-only max-[701px]:col-span-full max-[701px]:order-first max-[701px]:mb-[2px] max-[701px]:text-[16px] max-[701px]:font-semibold max-[701px]:leading-[30px] max-[701px]:text-[#ED3493]"
      >
        {collection.mobileHeading}
      </h3>
      {index % 2 === 0 && (
        <div className="min-w-0 max-[700px]:hidden max-[701px]:hidden">
          {poster}
        </div>
      )}
      {collection.products.map((product, productIndex) => (
        <Link
          className="block min-w-0 text-inherit no-underline focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 max-[701px]:order-1"
          href={`/shop/${product.slug}`}
          key={`${collection.name}-${productIndex}`}
        >
          <article className="min-w-0">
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
        </Link>
      ))}
      {index % 2 === 1 && (
        <div className="min-w-0 max-[700px]:hidden max-[701px]:hidden">
          {poster}
        </div>
      )}
    </section>
  );
}
