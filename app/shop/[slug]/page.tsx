import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/product-detail";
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
    <Suspense
      fallback={
        <main aria-busy="true" className="product-page">
          <div className="product-layout">
            <div className="product-main-placeholder" />
            <div className="product-information" />
          </div>
        </main>
      }
    >
      <ProductContent params={props.params} />
    </Suspense>
  );
}
