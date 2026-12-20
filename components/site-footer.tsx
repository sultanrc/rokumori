import Link from "next/link";

const footerGroups = [
  { title: "SHOP", links: ["All Items", "New Arrivals"] },
  { title: "CATEGORIES", links: ["Hoshi", "Hotties", "Tora Top", "FUR Top"] },
  { title: "SOCIALS", links: ["Instagram", "TikTok"] },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <Link
            aria-label="Rokumori home"
            className="brand-wordmark"
            data-asset="/images/brand/rokumori-logo.svg"
            href="/"
          >
            ROKUMORI
          </Link>
          <address>
            <span>Jakarta, Indonesia</span>
            <a href="tel:087777348425">087777348425</a>
            <a href="mailto:rokumori@gmail.com">rokumori@gmail.com</a>
          </address>
        </div>
        <div className="footer-link-groups" id="socials">
          {footerGroups.map((group) => (
            <nav aria-label={group.title} key={group.title}>
              <h2>{group.title}</h2>
              {group.links.map((link) => (
                <a href={group.title === "SOCIALS" ? "#socials" : "#items"} key={link}>
                  {link}
                </a>
              ))}
            </nav>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <div aria-label="Payment methods" className="payment-placeholders">
          <span data-asset="/images/payments/payment-01.svg" />
          <span data-asset="/images/payments/payment-02.svg" />
          <span data-asset="/images/payments/payment-03.svg" />
          <span data-asset="/images/payments/payment-04.svg" />
        </div>
        <p>Rokumori @2026, Jakarta. Website by kk2tan</p>
      </div>
    </footer>
  );
}

