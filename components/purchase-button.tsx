function WhatsappIcon() {
  return (
    <img
      alt=""
      aria-hidden="true"
      className="size-5 shrink-0 object-contain"
      src="/whatsapp_button.svg"
    />
  );
}

function ShopeeIcon() {
  return (
    <img
      alt=""
      aria-hidden="true"
      className="size-5 shrink-0 brightness-0 invert object-contain"
      src="/shopee.svg"
    />
  );
}

export default function PurchaseButton({
  href,
  kind,
  className,
}: {
  href: string | null;
  kind: "whatsapp" | "shopee";
  className: string;
}) {
  const isWhatsapp = kind === "whatsapp";
  const content = (
    <>
      <span className="flex items-center gap-4 font-[family-name:var(--font-barlow-condensed),'Barlow_Condensed',sans-serif] text-[22px] text-white">
        {isWhatsapp ? <WhatsappIcon /> : <ShopeeIcon />}
        {isWhatsapp ? "WHATSAPP" : "SHOPEE"}
      </span>
      <span
        aria-hidden="true"
        className="flex items-center border-l border-white/55 pl-3 font-[family-name:var(--font-barlow-condensed),'Barlow_Condensed',sans-serif] text-xl text-white"
      >
        <img
          alt=""
          aria-hidden="true"
          className="size-4 shrink-0 brightness-0 invert object-contain"
          src="/arrow.svg"
        />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        className={`${className} flex h-[50px] w-[220px] min-w-0 items-center justify-between px-4 font-[family-name:var(--font-barlow)] text-[15px] font-extrabold tracking-[0.07em] focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 max-[700px]:h-12`}
        href={href}
        rel="noreferrer"
        target="_blank"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      aria-label={`${isWhatsapp ? "WhatsApp" : "Shopee"} order link not configured`}
      className={`${className} flex h-12.5 w-55 min-w-0 items-center justify-between border-0 px-4 font-(family-name:--font-barlow) text-[15px] font-extrabold tracking-[0.07em] opacity-100 disabled:cursor-default focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 max-[700px]:h-12`}
      disabled
      type="button"
    >
      {content}
    </button>
  );
}
