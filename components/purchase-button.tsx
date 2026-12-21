function WhatsappIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
      <path
        d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4.1A8 8 0 1 1 20 11.6Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
      <path
        d="M9 8.5c.3-.5.6-.5 1-.5l.8 1.8-.7.9c.7 1.3 1.7 2.2 3 2.8l.8-.8 1.8.8c0 .4-.1.8-.5 1.1-.7.6-1.6.7-2.5.4-2.4-.8-4.9-3.1-5.3-5.4-.1-.4.4-.9.6-1.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ShopeeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
      <path
        d="M5 8h14l1.2 12H3.8L5 8Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
      <path
        d="M9 9V6a3 3 0 0 1 6 0v3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.6"
      />
      <path
        d="M9.3 13.2c.4-.7 1.1-1 2.1-1 1.1 0 1.8.5 1.8 1.2 0 1.8-3.8.8-3.8 2.8 0 .7.7 1.2 1.8 1.2.9 0 1.6-.3 2-1"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.3"
      />
    </svg>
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
      <span className="flex h-[25px] items-center border-l border-white/55 pl-3 font-[family-name:Arial,sans-serif] text-lg">
        {isWhatsapp ? <WhatsappIcon /> : <ShopeeIcon />}
        {isWhatsapp ? "WHATSAPP" : "SHOPEE"}
      </span>
      <span aria-hidden="true" className="flex h-[25px] items-center border-l border-white/55 pl-3 font-[family-name:Arial,sans-serif] text-lg">
        ↗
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
      className={`${className} flex h-[50px] w-[220px] min-w-0 items-center justify-between border-0 px-4 font-[family-name:var(--font-barlow)] text-[15px] font-extrabold tracking-[0.07em] opacity-100 disabled:cursor-default focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 max-[700px]:h-12`}
      disabled
      type="button"
    >
      {content}
    </button>
  );
}
