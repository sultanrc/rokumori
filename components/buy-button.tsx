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
      <span className="relative z-10 flex items-center gap-4 font-[family-name:var(--font-barlow-condensed),'Barlow_Condensed',sans-serif] text-[22px] text-white">
        {isWhatsapp ? <WhatsappIcon /> : <ShopeeIcon />}

        <span>{isWhatsapp ? "WHATSAPP" : "SHOPEE"}</span>
      </span>

      <span
        aria-hidden="true"
        className="relative z-10 flex items-center border-l border-white/40 pl-3 transition-colors duration-300 group-hover:border-white"
      >
        <img
          alt=""
          aria-hidden="true"
          className="size-4 shrink-0 brightness-0 invert object-contain transition-transform duration-300 ease-out group-hover:scale-125"
          src="/arrow.svg"
        />
      </span>
    </>
  );

  const buttonClass = `${className} group relative flex h-[50px] w-[220px] min-w-0 cursor-pointer items-center justify-between overflow-hidden px-4 font-[family-name:var(--font-barlow)] text-[15px] font-extrabold tracking-[0.07em] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[4px_5px_0px_rgba(0,0,0,0.18)] active:translate-y-0 active:shadow-none focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 max-[700px]:h-12`;

  const buttonContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-white/0 transition-colors duration-300 group-hover:bg-white/10"
      />

      {content}
    </>
  );

  if (href) {
    return (
      <a className={buttonClass} href={href} rel="noreferrer" target="_blank">
        {buttonContent}
      </a>
    );
  }

  return (
    <button
      aria-label={`${isWhatsapp ? "WhatsApp" : "Shopee"} order link not configured`}
      className={buttonClass}
      type="button"
    >
      {buttonContent}
    </button>
  );
}
