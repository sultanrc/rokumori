import { collectionData } from "@/data/collections";
import CollectionSection from "@/components/collection";

export default function CollectionsSection() {
  return (
    <section
      id="items"
      className="mx-auto w-[min(calc(100%-3rem),72rem)] pb-8 pt-2.5 max-[700px]:w-[calc(100%-2rem)] max-[700px]:pt-0"
    >
      <div className="mb-8 flex items-center justify-between max-[700px]:mb-[27px]">
        <h2 className="m-0 text-2xl font-semibold tracking-tight max-[700px]:text-base">
          ITEMS by COLLECTIONS
        </h2>
      </div>
      <div className="flex flex-col gap-22 max-[700px]:gap-[30px]">
        {collectionData.map((collection, index) => (
          <CollectionSection
            collection={collection}
            index={index}
            key={collection.name}
          />
        ))}
      </div>
    </section>
  );
}
