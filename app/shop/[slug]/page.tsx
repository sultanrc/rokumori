import { Suspense } from "react";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/footer";
import SiteHeader from "@/components/navbar";
import ProductDetail from "@/components/product";
import { products } from "@/data/products";

export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }));
}

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products[slug];
  if (!product) notFound();

  return <ProductDetail product={product} />;
}

export default function ShopProductPage(props: PageProps<"/shop/[slug]">) {
  return (
    <>
      <SiteHeader />
      <Suspense
        fallback={
          <main
            aria-busy="true"
            className="mx-auto mb-[70px] mt-20 w-[min(calc(100%_-_48px),1184px)] max-[700px]:mb-12 max-[700px]:mt-4 max-[700px]:w-[calc(100%_-_32px)]"
          >
            <div className="grid grid-cols-2 items-start gap-16 max-[700px]:grid-cols-1 max-[700px]:gap-7">
              <div className="aspect-[1.25] w-full bg-[#d9d9d9] max-[700px]:aspect-square" />
              <div className="min-w-0" />
            </div>
          </main>
        }
      >
        <ProductContent params={props.params} />
      </Suspense>
      <SiteFooter />
    </>
  );
}
