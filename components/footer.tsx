import Link from "next/link";
import Image from "next/image";

const footerGroups = [
  {
    title: "SHOP",
    links: [
      { label: "Tops", href: "#items" },
      { label: "Bottoms", href: "#items" },
      { label: "Co-ords", href: "#items" },
      { label: "Lookbook", href: "#items" },
    ],
  },
  {
    title: "CATEGORIES",
    links: [
      { label: "Size Chart", href: "#size-chart" },
      { label: "Bottoms", href: "#items" },
      { label: "Co-ords", href: "#items" },
      { label: "Lookbook", href: "#items" },
    ],
  },
  {
    title: "SOCIALS",
    links: [
      { label: "Whatsapp", href: "https://wa.me/6287777348425" },
      { label: "Instagram", href: "#socials" },
      { label: "Tiktok", href: "#socials" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer
      className="bg-white font-[family-name:var(--font-dm-sans)] text-black border-t border-[#e5e5e5] max-[700px]:-mt-1 max-[700px]:px-4"
      id="contact"
    >
      {/* Bagian Atas: Logo, Alamat, Navigasi & Payment Icons */}
      <div className="mx-auto flex max-w-[1140px] justify-between gap-12 px-6 pb-12 pt-14 max-[700px]:flex-col max-[700px]:gap-[25px] max-[700px]:px-0 max-[700px]:pb-[25px] max-[700px]:pt-[18px]">
        {/* Kiri: Logo & Info Kontak */}
        <div className="flex flex-col items-start max-[700px]:w-full max-[700px]:flex-row max-[700px]:items-center max-[700px]:justify-between">
          <Link
            aria-label="Rokumori home"
            className="w-fit focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
            href="/"
          >
            <Image
              alt="ROKUMORI"
              className="h-auto w-[140px] object-contain -mt-6 max-[700px]:mt-0 max-[700px]:w-[100px]"
              height={70}
              priority
              src="/logo.png"
              width={110}
            />
          </Link>

          <address className="flex flex-col gap-1.5 text-[13px] not-italic leading-snug text-black max-[700px]:w-[141px] max-[700px]:items-start max-[700px]:gap-1 max-[700px]:text-left max-[700px]:text-[14px] max-[700px]:font-medium max-[700px]:leading-[19px]">
            <span>Jakarta, Indonesia</span>
            <a
              className="w-fit hover:underline focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
              href="tel:087777348425"
            >
              087777348425
            </a>
            <a
              className="w-fit hover:underline focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
              href="mailto:rokumori@gmail.com"
            >
              rokumori@gmail.com
            </a>
          </address>
        </div>

        {/* Kanan: 3 Kolom Menu + Logo Pembayaran di bawahnya */}
        <div className="flex flex-col" id="socials">
          <div className="grid grid-cols-[repeat(3,minmax(120px,1fr))] gap-10 max-[700px]:grid-cols-3 max-[700px]:gap-3">
            {footerGroups.map((group) => (
              <nav
                aria-label={group.title}
                className="flex flex-col gap-1 text-[13px] max-[700px]:items-center max-[700px]:gap-[6px] max-[700px]:text-center max-[700px]:text-[14px] max-[700px]:font-medium max-[700px]:leading-[19px]"
                key={group.title}
              >
                <h2 className="mb-1 text-[13px] font-bold uppercase tracking-tight text-black max-[700px]:mb-0 max-[700px]:text-[13px] max-[700px]:leading-[19px]">
                  {group.title}
                </h2>
                {group.links.map((link) => (
                  <a
                    className="w-fit hover:underline focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
                    href={link.href}
                    key={link.label}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            ))}
          </div>

          {/* Logo Metode Pembayaran (QRIS, GoPay, DANA, LinkAja) */}
          <div
            aria-label="Payment methods"
            className="mt-10 flex items-center gap-4 max-[700px]:mt-[25px] max-[700px]:w-full max-[700px]:justify-center max-[700px]:gap-[14px]"
          >
            {/* Ganti src dengan path file gambar payment kamu di folder public */}
            <img
              alt="QRIS"
              className="h-4 w-auto object-contain max-[700px]:size-[42px] max-[700px]:shrink-0"
              src="/images/payments/qris.svg"
            />
            <img
              alt="GoPay"
              className="h-4 w-auto object-contain max-[700px]:size-[42px] max-[700px]:shrink-0"
              src="/images/payments/gopay.svg"
            />
            <img
              alt="DANA"
              className="h-4 w-auto object-contain max-[700px]:size-[42px] max-[700px]:shrink-0"
              src="/images/payments/dana.svg"
            />
            <img
              alt="LinkAja"
              className="h-7 w-auto object-contain max-[700px]:size-[42px] max-[700px]:shrink-0"
              src="/images/payments/linkaja.svg"
            />
          </div>
        </div>
      </div>

      {/* Bagian Bawah: Garis Pemisah & Copyright Tengah */}
      <div className="border-t border-[#e5e5e5] bg-[#fafafa] px-4 py-2 text-center text-[12px] text-[#888888] max-[700px]:bg-[#F9F9F9] max-[700px]:px-2 max-[700px]:py-[15px] max-[700px]:font-[family-name:var(--font-inter)] max-[700px]:text-[12px] max-[700px]:font-light max-[700px]:leading-[17px] max-[700px]:text-black/60">
        <p className="m-0">
          Rokumori @2026, Jakarta. Website by{" "}
          <a
            className="underline underline-offset-2 hover:text-black focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
            href="#socials"
          >
            kk2tan
          </a>
        </p>
      </div>
    </footer>
  );
}