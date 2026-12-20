import Link from "next/link";

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
      <circle cx="10.8" cy="10.8" r="6.3" stroke="currentColor" strokeWidth="1.6" />
      <path d="m15.5 15.5 4 4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
      <path d="M5 8h14l1.2 12H3.8L5 8Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link
          aria-label="Rokumori home"
          className="brand-wordmark"
          data-asset="/images/brand/rokumori-logo.svg"
          href="/"
        >
          ROKUMORI
        </Link>
        <nav aria-label="Main navigation" className="desktop-navigation">
          <a href="#items">ITEM</a>
          <a href="#items">COLLECTION</a>
          <a href="#lookbook">STYLING</a>
        </nav>
        <div className="desktop-header-actions">
          <a aria-label="Instagram" className="social-icon" href="#socials">
            ◎
          </a>
          <a aria-label="TikTok" className="social-icon" href="#socials">
            ♪
          </a>
          <button aria-label="Shopping bag" type="button">
            <BagIcon />
          </button>
          <button aria-label="Search" type="button">
            <SearchIcon />
          </button>
        </div>
        <div className="mobile-header-actions">
          <button aria-label="Search" type="button">
            <SearchIcon />
          </button>
          <button aria-label="Open menu" type="button" className="menu-icon">
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

