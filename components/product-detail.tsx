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
    <section aria-label="Product gallery" className="product-gallery">
      <div
        aria-label={`Product photo ${items[activeIndex]} placeholder`}
        className="product-main-placeholder"
        data-asset={`/images/products/${slug}-${items[activeIndex]}.jpg`}
        role="img"
      />
      <div aria-label="Product photos" className="product-thumbnails" role="group">
        {items.map((item, index) => (
          <button
            aria-label={`Show product photo ${item}`}
            aria-pressed={index === activeIndex}
            className={`product-thumbnail ${index === activeIndex ? "thumbnail-active" : ""}`}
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
    <div className="size-guide-wrap">
      <table className="size-guide">
        <thead>
          <tr>
            <th scope="col">SIZE GUIDE</th>
            {sizes.map((size, index) => (
              <th key={size} scope="col">
                SIZE {index + 1}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {measurements.map(([label, ...values]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {values.map((value, index) => (
                <td key={`${label}-${index}`}>{value}</td>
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
    <main className="product-page">
      <div className="product-layout">
        <ProductGallery items={product.gallery} slug={product.slug} />
        <div className="product-information">
          <p className="product-breadcrumb">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="product-price">{product.price}</p>
          <fieldset className="variant-group color-variant">
            <legend>Choose Color:</legend>
            <div className="color-options">
              <button
                aria-label="White"
                aria-pressed={color === "white"}
                className={`color-swatch swatch-white ${color === "white" ? "swatch-selected" : ""}`}
                onClick={() => setColor("white")}
                type="button"
              />
              <button
                aria-label="Black"
                aria-pressed={color === "black"}
                className={`color-swatch swatch-black ${color === "black" ? "swatch-selected" : ""}`}
                onClick={() => setColor("black")}
                type="button"
              />
            </div>
          </fieldset>
          <fieldset className="variant-group size-variant">
            <legend>Choose Size:</legend>
            <div className="size-options">
              {sizes.map((item) => (
                <button
                  aria-pressed={size === item}
                  className={`size-option ${size === item ? "size-selected" : ""}`}
                  key={item}
                  onClick={() => setSize(item)}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="product-order">
            <p>Order via:</p>
            <div className="product-purchase-actions">
              <PurchaseButton
                className="product-purchase-button whatsapp-button"
                href={product.purchaseUrls.whatsapp}
                kind="whatsapp"
              />
              <PurchaseButton
                className="product-purchase-button shopee-button"
                href={product.purchaseUrls.shopee}
                kind="shopee"
              />
            </div>
          </div>
          <SizeGuide />
        </div>
      </div>
      <section aria-labelledby="related-title" className="related-products">
        <h2 id="related-title">RELATED PRODUCTS</h2>
        <div className="related-grid">
          {["01", "02", "03", "04"].map((item) => (
            <div
              aria-label={`Related product ${item} placeholder`}
              className="related-placeholder"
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
