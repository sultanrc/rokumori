"use client";

import { useState, type PointerEvent } from "react";

const posters = [
  {
    name: "Campaign poster one",
    tone:
      "bg-[#e7e1e2] before:inset-[9%_8%] before:border before:border-black/[0.08]",
    asset: "/images/campaign/campaign-left.jpg",
  },
  {
    name: "TOO HOT TO MISS",
    tone:
      "bg-[#e2dada] before:inset-[7%] before:border before:border-black/[0.10] after:absolute after:left-1/2 after:top-1/2 after:aspect-[0.72] after:w-[42%] after:-translate-x-1/2 after:-translate-y-1/2 after:bg-[#d3cbcb]",
    asset: "/images/campaign/too-hot-to-miss.jpg",
  },
  {
    name: "Campaign poster three",
    tone:
      "bg-[#e5dfde] before:inset-[10%_7%] before:border before:border-black/[0.08]",
    asset: "/images/campaign/campaign-right.jpg",
  },
];

function Poster({ index, active = false }: { index: number; active?: boolean }) {
  const poster = posters[index];
  return (
    <div
      aria-label={`${poster.name} — campaign artwork placeholder`}
      className={`relative aspect-[0.77] w-full overflow-hidden before:absolute before:content-[''] after:content-[''] max-[700px]:w-[78%] ${poster.tone} ${active ? "aspect-[0.82] max-[700px]:aspect-[0.84]" : "max-[700px]:aspect-[0.84]"}`}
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
      className="relative mx-auto w-full max-w-[1440px] overflow-hidden px-14 pt-[26px] max-[700px]:px-0 max-[700px]:pt-3"
      role="region"
    >
      <div
        aria-hidden="true"
        className="absolute left-[3.8%] top-[46%] z-[1] -rotate-12 font-[family-name:var(--font-dm-sans)] text-[52px] leading-none text-[#ee3290] max-[700px]:hidden"
        data-asset="/images/ornaments/y2k-star.svg"
      >
        ✳
      </div>
      <div
        aria-hidden="true"
        className="absolute right-[3.8%] top-[46%] z-[1] font-[family-name:var(--font-dm-sans)] text-[34px] leading-none text-[#ee3290] max-[700px]:hidden"
        data-asset="/images/ornaments/y2k-ring.svg"
      >
        ◉
      </div>
      <div className="mx-auto grid h-[clamp(350px,34vw,470px)] w-full max-w-[1100px] grid-cols-[1fr_1.13fr_1fr] items-center gap-[22px] max-[700px]:hidden">
        <Poster index={0} />
        <Poster index={1} active />
        <Poster index={2} />
      </div>
      <div
        className="hidden w-full touch-pan-y overflow-hidden max-[700px]:block"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => setTouchStart(null)}
      >
        <div
          className={`flex w-[300%] transition-transform duration-[280ms] ease-out ${["translate-x-0", "-translate-x-1/3", "-translate-x-2/3"][activeIndex]}`}
        >
          {posters.map((poster, index) => (
            <div
              className="flex w-1/3 flex-[0_0_33.333333%] justify-center px-[10px]"
              key={poster.name}
            >
              <Poster index={index} active={index === activeIndex} />
            </div>
          ))}
        </div>
        <button
          aria-label="Campaign sebelumnya"
          className="absolute left-3 top-1/2 z-[2] grid h-[38px] w-8 -translate-y-1/2 cursor-pointer place-items-center border-0 bg-white/[0.78] focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
          onClick={() => move(-1)}
          type="button"
        >
          <Arrow direction="previous" />
        </button>
        <button
          aria-label="Campaign berikutnya"
          className="absolute right-3 top-1/2 z-[2] grid h-[38px] w-8 -translate-y-1/2 cursor-pointer place-items-center border-0 bg-white/[0.78] focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4"
          onClick={() => move(1)}
          type="button"
        >
          <Arrow direction="next" />
        </button>
      </div>
      <div
        aria-label="Pilih campaign"
        className="hidden justify-center gap-[7px] pt-[15px] max-[700px]:flex"
        role="group"
      >
        {posters.map((poster, index) => (
          <button
            aria-label={`Tampilkan ${poster.name}`}
            aria-current={index === activeIndex ? "true" : undefined}
            className={`h-1.5 w-1.5 cursor-pointer rounded-full border-0 p-0 focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 ${index === activeIndex ? "bg-[#111]" : "bg-[#d2d2d2]"}`}
            key={poster.name}
            onClick={() => setActiveIndex(index)}
            type="button"
          />
        ))}
      </div>
    </section>
  );
}
