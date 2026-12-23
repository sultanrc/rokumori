"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
      <circle
        cx="10.8"
        cy="10.8"
        r="6.3"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="m15.5 15.5 4 4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
      <path
        d="M5 8h14l1.2 12H3.8L5 8Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M9 9V6a3 3 0 0 1 6 0v3"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 px-6 transition-all duration-300 max-[700px]:px-4 ${
        isScrolled
          ? "h-12 bg-white/75 shadow-xs backdrop-blur-md max-[700px]:h-10"
          : "h-[88px] bg-white max-[700px]:h-16"
      }`}
    >
      <div className="mx-auto grid h-full w-full max-w-[1200px] grid-cols-[1fr_auto_1fr] items-center max-[700px]:grid-cols-[1fr_auto]">
        <Link
          aria-label="Rokumori home"
          className="relative flex h-full w-[180px] items-center overflow-hidden focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 max-[700px]:w-[140px]"
          href="/"
        >
          {/* Logo awal (saat di paling atas) */}
          <Image
            src="/logo.png"
            alt="Rokumori Logo"
            width={120}
            height={100}
            priority
            className={`absolute left-4 h-25 w-auto max-w-none object-contain transition-all duration-300 max-[700px]:h-12 ${
              isScrolled
                ? "pointer-events-none -translate-y-2 scale-90 opacity-0"
                : "translate-y-0 scale-100 opacity-100"
            }`}
          />
          {/* Logo baru (saat di-scroll) */}
          <Image
            src="/logo_font.png"
            alt="Rokumori Logo"
            width={240}
            height={240}
            priority
            className={`absolute left-0 h-auto w-[150px] max-w-none object-contain transition-all duration-300 max-[700px]:w-[120px] ${
              isScrolled
                ? "translate-y-0 scale-100 opacity-100"
                : "pointer-events-none translate-y-2 scale-90 opacity-0"
            }`}
          />
        </Link>
        <nav
          aria-label="Main navigation"
          className="flex items-center gap-8 font-[family-name:var(--font-dm-sans)] text-[11px] font-semibold tracking-[0.08em] max-[700px]:hidden"
        >
          <a
            className="text-inherit no-underline focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
            href="#items"
          >
            ITEM
          </a>
          <a
            className="text-inherit no-underline focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
            href="#items"
          >
            COLLECTION
          </a>
          <a
            className="text-inherit no-underline focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
            href="#lookbook"
          >
            STYLING
          </a>
        </nav>
        <div className="flex items-center justify-self-end gap-7 max-[700px]:hidden">
          <Link aria-label="Instagram" href="#socials">
            <Image
              src="/whatsapp.svg"
              alt="Whatsapp"
              width={20}
              height={20}
              priority
            />
          </Link>
          <Link aria-label="TikTok" href="#socials">
            <Image
              src="/shopee.svg"
              alt="Shopee"
              width={20}
              height={20}
              priority
              className="-mt-1"
            />
          </Link>
          <Link aria-label="Shopping bag" href="">
            <Image
              src="/instagram.svg"
              alt="Instagram"
              width={20}
              height={20}
              priority
            />
          </Link>
          {/* <Link aria-label="Search" href="">
            <SearchIcon />
          </Link> */}
        </div>
        <div className="hidden items-center gap-5 max-[700px]:flex">
          <button aria-label="Search" type="button">
            <SearchIcon />
          </button>
          <button
            aria-label="Open menu"
            className="grid h-[22px] w-[22px] content-center gap-[5px] border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
            type="button"
          >
            <span className="block h-px w-5 bg-[#111]" />
            <span className="block h-px w-5 bg-[#111]" />
          </button>
        </div>
      </div>
    </header>
  );
}
