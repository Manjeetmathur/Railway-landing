"use client";

import { useRef } from "react";

const PORTALS = [
  {
    name: "india.gov.in",
    sub: "National Portal of India",
    href: "https://india.gov.in/",
  },
  {
    name: "MyGov",
    sub: "मेरी सरकार",
    href: "https://www.mygov.in/",
    lang: "hi",
  },
  {
    name: "Incredible India",
    sub: "Ministry of Tourism",
    href: "https://www.incredibleindia.gov.in/en",
  },
  {
    name: "Museums of India",
    sub: "National repository",
    href: "https://museumsofindia.gov.in/repository",
  },
  {
    name: "Make in India",
    sub: "Invest in India",
    href: "https://www.makeinindia.com/",
  },
  {
    name: "Indian Railways",
    sub: "Ministry of Railways",
    href: "https://indianrailways.gov.in/",
  },
  {
    name: "IRCTC",
    sub: "Tickets, catering & tourism",
    href: "https://www.irctc.co.in/",
  },
];

export function PartnersCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);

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
    <div className="partners" data-carousel>
      <button
        type="button"
        className="carousel-btn"
        data-prev
        aria-label="Scroll portals left"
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
      <ul ref={trackRef} className="partners-track">
        {PORTALS.map((portal) => (
          <li key={portal.name}>
            <a
              className="partner"
              href={portal.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {portal.name}
              <small lang={portal.lang}>{portal.sub}</small>
              <span className="sr-only newtab"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="carousel-btn"
        data-next
        aria-label="Scroll portals right"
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
  );
}
