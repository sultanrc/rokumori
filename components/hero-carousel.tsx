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

function getRelativeOffset(index: number, activeIndex: number, total: number) {
  let offset = index - activeIndex;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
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

  return (
    <section
      aria-label="Campaign posters"
      aria-roledescription="carousel"
      className="relative mx-auto w-full max-w-[1440px] px-4 pt-3 min-[701px]:px-14 min-[701px]:pt-[26px]"
      role="region"
    >
      <div
        className="relative mx-auto flex w-full max-w-[1100px] touch-pan-y select-none items-center justify-center"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => setTouchStart(null)}
      >
        {/* Area track carousel */}
        <div className="relative flex w-full items-center justify-center overflow-x-clip py-2">
          {/* Spacer untuk menjaga tinggi container tetap sesuai rasio 4:5 */}
          <div
            aria-hidden="true"
            className="invisible aspect-[4/5] w-full max-w-105 min-[701px]:w-[36%] min-[701px]:max-w-none"
          />

          {posters.map((poster, index) => {
            const offset = getRelativeOffset(
              index,
              activeIndex,
              posters.length,
            );
            const isActive = offset === 0;
            const isPrev = offset === -1;
            const isNext = offset === 1;

            let positionClasses =
              "pointer-events-none z-0 translate-x-0 scale-75 opacity-0";

            if (isActive) {
              positionClasses =
                "z-20 translate-x-0 scale-100 opacity-100 shadow-[0_16px_48px_rgba(15,23,42,0.12)]";
            } else if (isPrev) {
              positionClasses =
                "pointer-events-none z-10 -translate-x-full scale-95 opacity-0 min-[701px]:pointer-events-auto min-[701px]:-translate-x-[96%] min-[701px]:scale-[0.82] min-[701px]:cursor-pointer min-[701px]:opacity-75 min-[701px]:hover:opacity-90";
            } else if (isNext) {
              positionClasses =
                "pointer-events-none z-10 translate-x-full scale-95 opacity-0 min-[701px]:pointer-events-auto min-[701px]:translate-x-[96%] min-[701px]:scale-[0.82] min-[701px]:cursor-pointer min-[701px]:opacity-75 min-[701px]:hover:opacity-90";
            }

            return (
              <div
                key={poster.src}
                aria-hidden={!isActive}
                aria-label={`Poster ${index + 1} dari ${posters.length}: ${poster.name}`}
                aria-roledescription="slide"
                onClick={() => {
                  if (isPrev) move(-1);
                  if (isNext) move(1);
                }}
                className={`absolute aspect-[4/5] w-full max-w-105 overflow-hidden rounded-sm bg-white shadow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform min-[701px]:w-[36%] min-[701px]:max-w-none ${positionClasses}`}
                role="group"
              >
                <Image
                  alt=""
                  className="pointer-events-none object-contain"
                  draggable={false}
                  fill
                  priority={isActive}
                  sizes={isActive ? "(max-width: 700px) 85vw, 36vw" : "30vw"}
                  src={poster.src}
                />
              </div>
            );
          })}
        </div>

        <button
          aria-label="Poster sebelumnya"
          className="absolute left-2 top-1/2 z-30 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-black/10 bg-white/90 shadow-md transition hover:bg-white focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 min-[701px]:-left-12"
          onClick={() => move(-1)}
          type="button"
        >
          <Arrow direction="previous" />
        </button>
        <button
          aria-label="Poster berikutnya"
          className="absolute right-2 top-1/2 z-30 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-black/10 bg-white/90 shadow-md transition hover:bg-white focus-visible:outline-2 focus-visible:outline-[#ed3493] focus-visible:outline-offset-4 min-[701px]:-right-12"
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
        Poster {activeIndex + 1} dari {posters.length}:{" "}
        {posters[activeIndex].name}
      </p>
    </section>
  );
}
