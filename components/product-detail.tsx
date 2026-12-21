"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import PurchaseButton from "@/components/purchase-button";

const sizes = ["S", "M", "L", "XL"] as const;
const measurements = [
  ["BODY WIDTH", "58cm", "60cm", "62cm", "65cm"],
  ["BODY LENGTH", "68cm", "71cm", "73cm", "75cm"],
  ["SHOULDER WIDTH", "17,5 cm", "19cm", "20cm", "21cm"],
  ["SLEEVE LENGTH FROM SHOULDER", "59cm", "62cm", "64cm", "66cm"],
] as const;

function ProductGallery({
  items,
  slug,
}: {
  items: readonly string[];
  slug: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <section aria-label="Product gallery" className="min-w-0">
      <div
        aria-label={`Product photo ${items[activeIndex]} placeholder`}
        className="aspect-[1.25] w-full bg-[#d9d9d9] max-[700px]:aspect-square"
        data-asset={`/images/products/${slug}-${items[activeIndex]}.jpg`}
        role="img"
      />
      <div
        aria-label="Product photos"
        className="mt-3 grid grid-cols-4 gap-3 max-[700px]:mt-[9px] max-[700px]:gap-[9px]"
        role="group"
      >
        {items.map((item, index) => (
          <button
            aria-label={`Show product photo ${item}`}
            aria-pressed={index === activeIndex}
            className={`aspect-square cursor-pointer border bg-[#d9d9d9] focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 ${index === activeIndex ? "border-[#222]" : "border-transparent"}`}
            data-asset={`/images/products/${slug}-${item}.jpg`}
            key={item}
            onClick={() => setActiveIndex(index)}
            type="button"
          />
        ))}
      </div>
    </section>
  );
}

function SizeGuide() {
  return (
    <div className="mt-7 border-t border-[#d9d9d9] pt-4 max-[700px]:mt-6 max-[700px]:pt-[13px]">
      <table className="w-full table-fixed border-collapse text-left">
        <thead>
          <tr>
            <th
              className="w-[39%] border-b border-[#e6e6e6] py-[11px] pl-0 pr-[5px] text-[9px] font-medium leading-[1.35] tracking-[0.015em] max-[700px]:w-[38%] max-[700px]:py-[10px] max-[700px]:pr-1 max-[700px]:text-[8px]"
              scope="col"
            >
              SIZE GUIDE
            </th>
            {sizes.map((size, index) => (
              <th
                className="px-[5px] py-[11px] border-b border-[#e6e6e6] text-[9px] font-semibold leading-[1.35] tracking-[0.015em] max-[700px]:px-[3px] max-[700px]:py-[10px] max-[700px]:text-[8px]"
                key={size}
                scope="col"
              >
                SIZE {index + 1}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {measurements.map(([label, ...values]) => (
            <tr key={label}>
              <th
                className="w-[39%] border-b border-[#e6e6e6] py-[11px] pl-0 pr-[5px] text-[10px] font-medium leading-[1.35] [overflow-wrap:anywhere] max-[700px]:w-[38%] max-[700px]:py-[10px] max-[700px]:pr-1 max-[700px]:text-[9px]"
                scope="row"
              >
                {label}
              </th>
              {values.map((value, index) => (
                <td
                  className="border-b border-[#e6e6e6] px-[5px] py-[11px] text-center text-[10px] leading-[1.35] [overflow-wrap:anywhere] max-[700px]:px-[3px] max-[700px]:py-[10px] max-[700px]:text-[9px]"
                  key={`${label}-${index}`}
                >
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ProductDetail({ product }: { product: Product }) {
  const [color, setColor] = useState<"white" | "black">("white");
  const [size, setSize] = useState<(typeof sizes)[number]>("M");
  return (
    <main className="mx-auto mb-[70px] mt-20 w-[min(calc(100%_-_48px),1184px)] max-[700px]:mb-12 max-[700px]:mt-4 max-[700px]:w-[calc(100%_-_32px)]">
      <div className="grid grid-cols-2 items-start gap-16 max-[700px]:grid-cols-1 max-[700px]:gap-7">
        <ProductGallery items={product.gallery} slug={product.slug} />
        <div className="min-w-0">
          <p className="mb-[18px] mt-0 text-[11px] font-medium tracking-[0.09em] text-[#666] max-[700px]:mb-[13px] max-[700px]:text-[10px]">
            {product.category}
          </p>
          <h1 className="m-0 max-w-[540px] text-[32px] font-bold leading-[1.15] tracking-[-0.045em] max-[700px]:text-2xl max-[700px]:tracking-[-0.035em]">
            {product.title}
          </h1>
          <p className="mb-7 mt-3 text-[19px] font-semibold max-[700px]:mb-[22px] max-[700px]:mt-[10px] max-[700px]:text-[17px]">
            {product.price}
          </p>
          <fieldset className="min-w-0 border-0 p-0">
            <legend className="mb-[10px] text-[11px] font-semibold">
              Choose Color:
            </legend>
            <div className="flex items-center gap-[10px]">
              <button
                aria-label="White"
                aria-pressed={color === "white"}
                className={`h-[38px] w-[38px] cursor-pointer border border-[#d5d5d5] bg-white focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 ${color === "white" ? "outline outline-1 outline-[#050505] outline-offset-2" : ""}`}
                onClick={() => setColor("white")}
                type="button"
              />
              <button
                aria-label="Black"
                aria-pressed={color === "black"}
                className={`h-[38px] w-[38px] cursor-pointer border border-[#d5d5d5] bg-[#050505] focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 ${color === "black" ? "outline outline-1 outline-[#050505] outline-offset-2" : ""}`}
                onClick={() => setColor("black")}
                type="button"
              />
            </div>
          </fieldset>
          <fieldset className="mt-[22px] min-w-0 border-0 p-0 max-[700px]:mt-5">
            <legend className="mb-[10px] text-[11px] font-semibold">
              Choose Size:
            </legend>
            <div className="flex items-center gap-[10px]">
              {sizes.map((item) => (
                <button
                  aria-pressed={size === item}
                  className={`grid h-[42px] w-[42px] cursor-pointer place-items-center border text-xs focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 ${size === item ? "border-[#050505] bg-[#050505] text-white" : "border-[#d6d6d6] bg-white"}`}
                  key={item}
                  onClick={() => setSize(item)}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="mt-7 max-[700px]:mt-6">
            <p className="mb-[10px] mt-0 text-[11px] font-semibold">
              Order via:
            </p>
            <div className="flex gap-3 max-[700px]:flex-col max-[700px]:gap-[9px]">
              <PurchaseButton
                className="bg-[#050405] max-[700px]:w-full"
                href={product.purchaseUrls.whatsapp}
                kind="whatsapp"
              />
              <PurchaseButton
                className="bg-[#ed3493] max-[700px]:w-full"
                href={product.purchaseUrls.shopee}
                kind="shopee"
              />
            </div>
          </div>
          <SizeGuide />
        </div>
      </div>
      <section
        aria-labelledby="related-title"
        className="mt-[82px] border-t border-[#d9d9d9] pt-[22px] max-[700px]:mt-12 max-[700px]:pt-[18px]"
      >
        <h2
          className="mb-7 mt-0 text-center text-xs font-semibold tracking-[0.12em] max-[700px]:mb-5 max-[700px]:text-[11px]"
          id="related-title"
        >
          RELATED PRODUCTS
        </h2>
        <div className="grid grid-cols-[repeat(4,minmax(0,240px))] justify-between gap-5 max-[700px]:grid-cols-2 max-[700px]:gap-3">
          {["01", "02", "03", "04"].map((item) => (
            <div
              aria-label={`Related product ${item} placeholder`}
              className="aspect-square bg-[#d9d9d9]"
              data-asset={`/images/products/related-${item}.jpg`}
              key={item}
              role="img"
            />
          ))}
        </div>
      </section>
    </main>
  );
}
