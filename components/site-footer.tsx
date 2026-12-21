import Link from "next/link";

const footerGroups = [
  { title: "SHOP", links: ["All Items", "New Arrivals"] },
  { title: "CATEGORIES", links: ["Hoshi", "Hotties", "Tora Top", "FUR Top"] },
  { title: "SOCIALS", links: ["Instagram", "TikTok"] },
];

export default function SiteFooter() {
  return (
    <footer className="bg-white px-[max(24px,calc((100%_-_1140px)/2))] pb-[22px] pt-[54px] max-[700px]:px-4 max-[700px]:pb-[18px] max-[700px]:pt-9" id="contact">
      <div className="flex justify-between gap-[60px] pb-[50px] max-[700px]:flex-col max-[700px]:gap-[34px] max-[700px]:pb-[30px]">
        <div>
          <Link
            aria-label="Rokumori home"
            className="w-fit text-[19px] font-extrabold tracking-[-0.07em] focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
            data-asset="/images/brand/rokumori-logo.svg"
            href="/"
          >
            ROKUMORI
          </Link>
          <address className="mt-5 flex flex-col gap-2 font-[family-name:var(--font-dm-sans)] text-xs not-italic max-[700px]:mt-[15px] max-[700px]:gap-[7px] max-[700px]:text-[11px]">
            <span>Jakarta, Indonesia</span>
            <a className="focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4" href="tel:087777348425">087777348425</a>
            <a className="focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4" href="mailto:rokumori@gmail.com">rokumori@gmail.com</a>
          </address>
        </div>
        <div className="grid grid-cols-[repeat(3,minmax(100px,1fr))] gap-14 max-[700px]:grid-cols-[repeat(3,minmax(0,1fr))] max-[700px]:gap-3" id="socials">
          {footerGroups.map((group) => (
            <nav
              aria-label={group.title}
              className="flex flex-col gap-[11px] font-[family-name:var(--font-dm-sans)] text-[11px] max-[700px]:gap-[9px] max-[700px]:text-[10px]"
              key={group.title}
            >
              <h2 className="mb-[5px] font-sans text-[11px] font-bold max-[700px]:text-[10px]">{group.title}</h2>
              {group.links.map((link) => (
                <a
                  className="focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
                  href={group.title === "SOCIALS" ? "#socials" : "#items"}
                  key={link}
                >
                  {link}
                </a>
              ))}
            </nav>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-[#dedede] pt-[18px] font-[family-name:var(--font-dm-sans)] text-[10px] max-[700px]:items-start max-[700px]:flex-col max-[700px]:gap-[18px] max-[700px]:text-[9px]">
        <div aria-label="Payment methods" className="flex items-center gap-2">
          <span className="block h-5 w-[38px] border border-[#dedede] bg-[#f5f5f5]" data-asset="/images/payments/payment-01.svg" />
          <span className="block h-5 w-[38px] border border-[#dedede] bg-[#f5f5f5]" data-asset="/images/payments/payment-02.svg" />
          <span className="block h-5 w-[38px] border border-[#dedede] bg-[#f5f5f5]" data-asset="/images/payments/payment-03.svg" />
          <span className="block h-5 w-[38px] border border-[#dedede] bg-[#f5f5f5]" data-asset="/images/payments/payment-04.svg" />
        </div>
        <p className="m-0">Rokumori @2026, Jakarta. Website by kk2tan</p>
      </div>
    </footer>
  );
}

