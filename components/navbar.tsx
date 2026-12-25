"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const navigationItems = [
  { label: "ITEM", href: "#items" },
  { label: "COLLECTION", href: "#items" },
  { label: "STYLING", href: "#lookbook" },
];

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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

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
      onKeyDown={(event) => {
        if (event.key === "Escape" && isMobileMenuOpen) {
          setIsMobileMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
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
          {navigationItems.map(({ label, href }) => (
            <a
              key={label}
              className="relative py-1 text-inherit no-underline transition-colors duration-300 hover:text-[#ed3493] after:content-[''] after:absolute after:bottom-1 after:left-0 after:h-[1px] after:w-full after:origin-center after:scale-x-0 after:bg-[#ed3493] after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
              href={href}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-self-end gap-7 max-[700px]:hidden">
          <Link
            aria-label="Whatsapp"
            className="inline-flex transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 hover:-rotate-[15deg] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
            href="#socials"
          >
            <Image
              src="/whatsapp.svg"
              alt="Whatsapp"
              width={20}
              height={20}
              priority
            />
          </Link>
          <Link
            aria-label="Shopee"
            className="inline-flex transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 hover:rotate-[15deg] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
            href="#socials"
          >
            <Image
              src="/shopee.svg"
              alt="Shopee"
              width={20}
              height={20}
              priority
              className="-mt-1"
            />
          </Link>
          <Link
            aria-label="Instagram"
            className="inline-flex transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 hover:-rotate-[15deg] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
            href="#socials"
          >
            <Image
              src="/instagram.svg"
              alt="Instagram"
              width={20}
              height={20}
              priority
            />
          </Link>
        </div>
        <div className="hidden items-center gap-5 max-[700px]:flex">
          <button aria-label="Search" type="button">
            <SearchIcon />
          </button>
          <button
            aria-controls="mobile-navigation"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            className="grid h-[22px] w-[22px] content-center gap-[5px] border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            ref={menuButtonRef}
            type="button"
          >
            <span className="block h-px w-5 bg-[#111]" />
            <span className="block h-px w-5 bg-[#111]" />
          </button>
        </div>
      </div>
      <nav
        aria-hidden={!isMobileMenuOpen}
        aria-label="Mobile navigation"
        className={`absolute left-0 right-0 top-full z-50 overflow-hidden border-t bg-white px-4 shadow-md transition-[max-height,opacity,transform,padding] duration-300 ease-out motion-reduce:transition-none min-[701px]:hidden ${
          isMobileMenuOpen
            ? "max-h-48 translate-y-0 border-[#e5e5e5] py-4 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-2 border-transparent py-0 opacity-0"
        }`}
        inert={!isMobileMenuOpen}
        id="mobile-navigation"
      >
        <div className="flex flex-col gap-2 font-[family-name:var(--font-dm-sans)] text-xs font-semibold tracking-[0.08em]">
          {navigationItems.map(({ label, href }) => (
            <a
              className="py-2 text-inherit no-underline hover:text-[#ed3493] focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-2"
              href={href}
              key={label}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
