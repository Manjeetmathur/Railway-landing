"use client";

import Link from "next/link";
import { useRef, useState } from "react";

const PERSONAS = [
  {
    label: "For Researchers",
    href: "/personas/researcher.html",
    image: "/assets/images/persona-researcher.svg",
  },
  {
    label: "For Media",
    href: "/personas/media.html",
    image: "/assets/images/persona-media.svg",
  },
];

export function PersonaCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const getBehavior = (): ScrollBehavior =>
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

  const stepWidth = () => {
    const track = trackRef.current;
    if (!track) return 0;
    const first = track.firstElementChild;
    return first ? first.getBoundingClientRect().width + 16 : track.clientWidth;
  };

  return (
    <div className="carousel" data-carousel>
      <ul
        ref={trackRef}
        className="carousel-track"
        onScroll={() => {
          const track = trackRef.current;
          if (!track) return;
          window.requestAnimationFrame(() => {
            const idx = Math.round(
              track.scrollLeft / Math.max(track.clientWidth, 1)
            );
            setActiveIndex(idx);
          });
        }}
      >
        {PERSONAS.map((persona) => (
          <li key={persona.href}>
            <Link className="persona" href={persona.href}>
              <img src={persona.image} alt="" width={180} height={180} />
              {persona.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="carousel-nav">
        <button
          type="button"
          className="carousel-btn"
          data-prev
          aria-label="Previous persona"
          onClick={() => {
            trackRef.current?.scrollBy({
              left: -stepWidth(),
              behavior: getBehavior(),
            });
          }}
        >
          <svg className="ico" aria-hidden="true">
            <use href="#i-chev-left" />
          </svg>
        </button>
        <ul className="carousel-dots">
          {PERSONAS.map((persona, idx) => (
            <li key={persona.href}>
              <button
                type="button"
                className="carousel-dot"
                aria-label={`Show persona ${idx + 1}`}
                aria-current={activeIndex === idx ? "true" : "false"}
                onClick={() => {
                  const track = trackRef.current;
                  if (!track) return;
                  track.scrollTo({
                    left: idx * track.clientWidth,
                    behavior: getBehavior(),
                  });
                }}
              />
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="carousel-btn"
          data-next
          aria-label="Next persona"
          onClick={() => {
            const track = trackRef.current;
            if (!track) return;
            const atEnd =
              track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
            if (atEnd) {
              track.scrollTo({ left: 0, behavior: getBehavior() });
            } else {
              track.scrollBy({ left: stepWidth(), behavior: getBehavior() });
            }
          }}
        >
          <svg className="ico" aria-hidden="true">
            <use href="#i-chev-right" />
          </svg>
        </button>
      </div>
    </div>
  );
}
