import Image from "next/image";
import PurchaseButton from "@/components/buy-button";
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

export default function PunchlineSection() {
  return (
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
          Serving nostalgic Y2K heat. Limited drops, maximum attitude, grab your
          fit before it’s gone.
        </p>
        <p className="text-sm font-bold max-[700px]:mb-2.5 max-[700px]:mt-5">
          Order via:
        </p>
        <div className="mt-1 flex justify-center gap-8 max-[700px]:w-full max-[700px]:flex-col max-[700px]:gap-2">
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
  );
}
