"use client";

import Image from "next/image";
import { useState, type PointerEvent } from "react";

const posters = [
  {
    name: "Too Hot to Miss",
    src: "/carousel/art1.jpeg",
  },
  {
    name: "Your Next Favorite Fit",
    src: "/carousel/art2.jpeg",
  },
  {
    name: "Tora Top and Hotties",
    src: "/carousel/art3.png",
  },
  {
    name: "The Hot Girl Selection",
    src: "/carousel/art4.png",
  },
];

function posterAt(index: number) {
  return (index + posters.length) % posters.length;
}

function PosterCard({
  index,
  active = false,
  className = "",
}: {
  index: number;
  active?: boolean;
  className?: string;
}) {
  const poster = posters[index];

  return (
    <div
      aria-hidden={!active}
      aria-label={`Poster ${index + 1} dari ${posters.length}: ${poster.name}`}
      aria-roledescription="slide"
      className={`relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-white shadow-sm ${active ? "shadow-[0_16px_48px_rgba(15,23,42,0.12)]" : "scale-[0.94] opacity-75"} ${className}`}
      role="group"
    >
      <Image
        alt=""
        className="object-contain"
        fill
        priority={active}
        sizes={active ? "(max-width: 700px) 85vw, 36vw" : "30vw"}
        src={poster.src}
      />
    </div>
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    setTouchStart(event.clientX);
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (touchStart === null) return;

    const distance = event.clientX - touchStart;
    if (Math.abs(distance) > 40) {
      setActiveIndex((index) => posterAt(index + (distance < 0 ? 1 : -1)));
    }
    setTouchStart(null);
  }

  function move(direction: -1 | 1) {
    setActiveIndex((index) => posterAt(index + direction));
  }

  const previousIndex = posterAt(activeIndex - 1);
  const nextIndex = posterAt(activeIndex + 1);

  return (
    <section
      aria-label="Campaign posters"
      aria-roledescription="carousel"
      className="relative mx-auto w-full max-w-[1440px] px-4 pt-3 min-[701px]:px-14 min-[701px]:pt-[26px]"
      role="region"
    >
      <div
        className="relative mx-auto grid w-full max-w-[1100px] touch-pan-y grid-cols-1 justify-items-center gap-6 min-[701px]:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)_minmax(0,0.82fr)] min-[701px]:items-center"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => setTouchStart(null)}
      >
        <PosterCard
          className="hidden min-[701px]:block"
          index={previousIndex}
        />
        <PosterCard
          active
          className="max-w-[420px] min-[701px]:max-w-none"
          index={activeIndex}
        />
        <PosterCard className="hidden min-[701px]:block" index={nextIndex} />

        <button
          aria-label="Poster sebelumnya"
          className="absolute left-2 top-1/2 z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-black/10 bg-white/90 shadow-md transition hover:bg-white focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 min-[701px]:-left-12"
          onClick={() => move(-1)}
          type="button"
        >
          <Arrow direction="previous" />
        </button>
        <button
          aria-label="Poster berikutnya"
          className="absolute right-2 top-1/2 z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-black/10 bg-white/90 shadow-md transition hover:bg-white focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 min-[701px]:-right-12"
          onClick={() => move(1)}
          type="button"
        >
          <Arrow direction="next" />
        </button>
      </div>

      <div
        aria-label="Pilih poster campaign"
        className="mt-[15px] flex items-center justify-center gap-2"
        role="group"
      >
        {posters.map((poster, index) => (
          <button
            aria-label={`Tampilkan poster ${index + 1}: ${poster.name}`}
            aria-current={index === activeIndex ? "true" : undefined}
            className={`h-1.5 cursor-pointer rounded-full border-0 p-0 transition-[width,background-color] duration-300 focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 ${
              index === activeIndex
                ? "w-8 bg-[#ed3493]"
                : "w-1.5 bg-neutral-300 hover:bg-neutral-500"
            }`}
            key={poster.src}
            onClick={() => setActiveIndex(index)}
            type="button"
          />
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        Poster {activeIndex + 1} dari {posters.length}: {posters[activeIndex].name}
      </p>
    </section>
  );
}
