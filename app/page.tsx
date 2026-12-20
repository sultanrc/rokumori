import HeroCarousel from "../components/hero-carousel";

const items = [
  {
    number: "01",
    name: "Item pertama",
    description: "Keterangan singkat untuk menjelaskan item ini.",
  },
  {
    number: "02",
    name: "Item kedua",
    description: "Keterangan singkat untuk menjelaskan item ini.",
  },
  {
    number: "03",
    name: "Item ketiga",
    description: "Keterangan singkat untuk menjelaskan item ini.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-neutral-950">
      <header className="mx-auto grid h-[120px] w-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-6 min-[1200px]:px-[150px]">
        <a className="w-fit text-sm font-semibold tracking-[0.2em]" href="#">
          ROKUMORI
        </a>
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-8 text-xs font-medium uppercase text-neutral-800 sm:flex"
        >
          <a className="transition-colors hover:text-neutral-500" href="#items">
            Item
          </a>
          <a className="transition-colors hover:text-neutral-500" href="#items">
            Collection
          </a>
          <a className="transition-colors hover:text-neutral-500" href="#lookbook">
            Styling
          </a>
        </nav>
        <div
          aria-hidden="true"
          className="flex items-center justify-self-end gap-6"
        >
          <svg
            className="size-5"
            fill="none"
            viewBox="0 0 24 24"
          >
            <rect
              height="16"
              rx="4.5"
              stroke="currentColor"
              strokeWidth="1.7"
              width="16"
              x="4"
              y="4"
            />
            <circle
              cx="12"
              cy="12"
              r="3.5"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
          </svg>
          <svg
            className="size-5"
            fill="none"
            viewBox="0 0 24 24"
          >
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
          <svg
            className="size-6"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              cx="10.8"
              cy="10.8"
              r="7.2"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <path
              d="m16 16 5 5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.7"
            />
          </svg>
        </div>
      </header>

      <main>
        <HeroCarousel />

        <section
          id="items"
          className="mx-auto w-full max-w-[1440px] px-6 py-24 min-[1200px]:px-[150px]"
        >
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
                Pilihan kami
              </p>
              <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
                Items
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-neutral-600">
              Pengantar singkat untuk items dan hal yang membuatnya istimewa.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <article key={item.number}>
                <div className="flex aspect-[4/5] items-end bg-neutral-100 p-5 text-xs text-neutral-400">
                  Keterangan gambar {item.number}
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-medium">{item.name}</h3>
                    <p className="mt-1 text-sm leading-6 text-neutral-600">
                      {item.description}
                    </p>
                  </div>
                  <span className="text-xs text-neutral-400">{item.number}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="lookbook"
          className="mx-auto grid w-full max-w-[1440px] gap-10 px-6 py-24 sm:grid-cols-2 sm:items-center min-[1200px]:px-[150px]"
        >
          <div className="flex aspect-[5/4] items-center justify-center bg-neutral-100 text-sm text-neutral-400">
            Keterangan gambar lookbook
          </div>
          <div className="max-w-md sm:pl-8">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
              Cerita visual
            </p>
            <h2 className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              Lookbook
            </h2>
            <p className="mt-5 text-sm leading-7 text-neutral-600">
              Keterangan tentang suasana, inspirasi, dan cerita di balik
              lookbook.
            </p>
            <a
              href="#footer"
              className="mt-7 inline-flex border-b border-neutral-400 pb-1 text-sm transition-colors hover:border-neutral-950"
            >
              Lihat cerita
            </a>
          </div>
        </section>
      </main>

      <footer
        id="footer"
        className="border-t border-neutral-200"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-6 py-10 sm:flex-row sm:items-end sm:justify-between min-[1200px]:px-[150px]">
          <div>
            <a href="#" className="text-sm font-semibold tracking-[0.2em]">
              ROKUMORI
            </a>
            <p className="mt-3 max-w-sm text-sm leading-6 text-neutral-600">
              Keterangan singkat tentang brand atau penutup halaman.
            </p>
          </div>
          <p className="text-xs text-neutral-500">
            © 2026 Rokumori. Semua hak dilindungi.
          </p>
        </div>
      </footer>
    </div>
  );
}
