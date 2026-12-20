"use client";

import { useState } from "react";

const slides = [
  "Keterangan untuk hero slide pertama.",
  "Keterangan untuk hero slide kedua.",
  "Keterangan untuk hero slide ketiga.",
  "Keterangan untuk hero slide keempat.",
];

type Direction = "next" | "previous";

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<Direction>("next");
  const [isTransitioning, setIsTransitioning] = useState(false);

  function moveSlide(nextDirection: Direction) {
    if (isTransitioning) return;

    setDirection(nextDirection);
    setIsTransitioning(true);
  }

  function finishTransition() {
    if (!isTransitioning) return;

    setActiveIndex(
      (index) =>
        (index + (direction === "next" ? 1 : -1) + slides.length) %
        slides.length,
    );
    setIsTransitioning(false);
  }

  function selectSlide(index: number) {
    setActiveIndex(index);
    setIsTransitioning(false);
  }

  const offsets = [-2, -1, 0, 1, 2];
  const translateX = isTransitioning
    ? direction === "next"
      ? "-40%"
      : "0%"
    : "-20%";

  return (
    <section
      aria-label="Hero carousel"
      aria-roledescription="carousel"
      className="w-full"
      role="region"
    >
      <div className="relative h-[min(35vw,470px)] min-h-[260px] overflow-hidden">
        <div
          className={`flex h-full w-[166.6667%] ${
            isTransitioning
              ? "transition-transform duration-500 ease-in-out"
              : "transition-none"
          }`}
          onTransitionEnd={finishTransition}
          style={{ transform: `translateX(${translateX})` }}
        >
          {offsets.map((offset) => {
            const slideIndex =
              (activeIndex + offset + slides.length) % slides.length;
            const isActive = offset === 0;
            const background =
              offset < 0
                ? "bg-neutral-100"
                : isActive
                  ? "bg-neutral-50"
                  : "bg-neutral-200";

            return (
              <div
                aria-hidden={!isActive}
                aria-label={`Slide ${slideIndex + 1} dari ${slides.length}`}
                aria-roledescription="slide"
                className={`flex h-full w-1/5 flex-none items-center justify-center ${background}`}
                key={`${offset}-${slideIndex}`}
                role="group"
              >
                {isActive && (
                  <p className="max-w-xs px-6 text-center text-sm leading-6 text-neutral-400">
                    {slides[slideIndex]}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <button
          aria-label="Slide sebelumnya"
          className="absolute left-6 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center text-neutral-950 transition-opacity hover:opacity-50 disabled:opacity-40 sm:left-[8%]"
          disabled={isTransitioning}
          onClick={() => moveSlide("previous")}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="size-7"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              d="m15 18-6-6 6-6"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.7"
            />
          </svg>
        </button>
        <button
          aria-label="Slide berikutnya"
          className="absolute right-6 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center text-neutral-950 transition-opacity hover:opacity-50 disabled:opacity-40 sm:right-[8%]"
          disabled={isTransitioning}
          onClick={() => moveSlide("next")}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="size-7"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              d="m9 18 6-6-6-6"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.7"
            />
          </svg>
        </button>
      </div>

      <div
        aria-label="Pilih slide"
        className="flex h-16 items-center justify-center gap-3"
        role="group"
      >
        {slides.map((_, index) => (
          <button
            aria-current={index === activeIndex ? "true" : undefined}
            aria-label={`Tampilkan slide ${index + 1}`}
            className={`h-3 w-14 rounded-full transition-colors ${
              index === activeIndex ? "bg-neutral-500" : "bg-neutral-200"
            }`}
            key={index}
            onClick={() => selectSlide(index)}
            type="button"
          />
        ))}
      </div>
    </section>
  );
}
