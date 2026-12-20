"use client";

import { useState, type PointerEvent } from "react";

const posters = [
  {
    name: "Campaign poster one",
    tone: "poster-tone-one",
    asset: "/images/campaign/campaign-left.jpg",
  },
  {
    name: "TOO HOT TO MISS",
    tone: "poster-tone-main",
    asset: "/images/campaign/too-hot-to-miss.jpg",
  },
  {
    name: "Campaign poster three",
    tone: "poster-tone-three",
    asset: "/images/campaign/campaign-right.jpg",
  },
];

function Poster({ index, active = false }: { index: number; active?: boolean }) {
  const poster = posters[index];
  return (
    <div
      aria-label={`${poster.name} — campaign artwork placeholder`}
      className={`campaign-poster ${poster.tone} ${active ? "campaign-poster-active" : ""}`}
      data-asset={poster.asset}
      role="img"
    />
  );
}

function Arrow({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
      <path
        d={direction === "previous" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    setTouchStart(event.clientX);
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (touchStart === null) return;
    const distance = event.clientX - touchStart;
    if (Math.abs(distance) > 40) {
      setActiveIndex((index) =>
        distance < 0
          ? (index + 1) % posters.length
          : (index - 1 + posters.length) % posters.length,
      );
    }
    setTouchStart(null);
  }

  function move(direction: -1 | 1) {
    setActiveIndex(
      (index) => (index + direction + posters.length) % posters.length,
    );
  }

  return (
    <section
      aria-label="Campaign carousel"
      aria-roledescription="carousel"
      className="hero-carousel"
      role="region"
    >
      <div
        aria-hidden="true"
        className="hero-ornament hero-ornament-left"
        data-asset="/images/ornaments/y2k-star.svg"
      >
        ✳
      </div>
      <div
        aria-hidden="true"
        className="hero-ornament hero-ornament-right"
        data-asset="/images/ornaments/y2k-ring.svg"
      >
        ◉
      </div>
      <div className="desktop-posters">
        <Poster index={0} />
        <Poster index={1} active />
        <Poster index={2} />
      </div>
      <div
        className="mobile-carousel-window"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => setTouchStart(null)}
      >
        <div
          className="mobile-carousel-track"
          style={{ transform: `translateX(-${activeIndex * (100 / posters.length)}%)` }}
        >
          {posters.map((poster, index) => (
            <div className="mobile-carousel-slide" key={poster.name}>
              <Poster index={index} active={index === activeIndex} />
            </div>
          ))}
        </div>
        <button
          aria-label="Campaign sebelumnya"
          className="carousel-arrow carousel-arrow-left"
          onClick={() => move(-1)}
          type="button"
        >
          <Arrow direction="previous" />
        </button>
        <button
          aria-label="Campaign berikutnya"
          className="carousel-arrow carousel-arrow-right"
          onClick={() => move(1)}
          type="button"
        >
          <Arrow direction="next" />
        </button>
      </div>
      <div aria-label="Pilih campaign" className="carousel-indicators" role="group">
        {posters.map((poster, index) => (
          <button
            aria-label={`Tampilkan ${poster.name}`}
            aria-current={index === activeIndex ? "true" : undefined}
            className={`carousel-indicator ${index === activeIndex ? "is-active" : ""}`}
            key={poster.name}
            onClick={() => setActiveIndex(index)}
            type="button"
          />
        ))}
      </div>
    </section>
  );
}
