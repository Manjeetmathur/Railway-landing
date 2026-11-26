"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

interface HeroSlide {
  image: string;
  kicker: string;
  title: string;
  text: string;
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
}

const SLIDES: HeroSlide[] = [
  {
    image: "/assets/images/hero-northeast.svg",
    kicker: "Since 1958",
    title: "Connecting the Northeast with the rest of India",
    text: "From the plains of north Bengal to the Brahmaputra valley and the hill states beyond, NFR keeps passengers and freight moving across some of the most demanding rail terrain in the country.",
    ctaLabel: "About NFR",
    ctaHref: "/ministry/about-us.html",
  },
  {
    image: "/assets/images/hero-helpline.svg",
    kicker: "Rail Madad",
    title: "One number for help on your journey: 139",
    text: "Call 139 for train enquiries, complaints, security and medical assistance, or lodge and track a complaint online on Rail Madad.",
    ctaLabel: "Open Rail Madad",
    ctaHref: "https://railmadad.indianrailways.gov.in/madad/final/home.jsp",
    external: true,
  },
  {
    image: "/assets/images/hero-recruitment.svg",
    kicker: "Public notice",
    title: "Beware of fake job offers",
    text: "Railway posts are filled only through recruitment notified by the Railway Recruitment Boards and Railway Recruitment Cells. Never pay anyone who promises you a railway job.",
    ctaLabel: "See official vacancies",
    ctaHref: "/offerings/vacancies.html",
  },
  {
    image: "/assets/images/hero-dhr.svg",
    kicker: "World Heritage",
    title: "Darjeeling Himalayan Railway",
    text: 'The famous "Toy Train" has climbed from the plains to Darjeeling since 1881 and is part of the UNESCO World Heritage Site "Mountain Railways of India".',
    ctaLabel: "Know more",
    ctaHref: "/connect/darjeeling-himalayan-railway.html",
  },
];

function subscribeReducedMotion(cb: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const [manualPlaying, setManualPlaying] = useState<boolean | null>(null);
  const playing = manualPlaying ?? !reducedMotion;
  const [hoverPaused, setHoverPaused] = useState(false);
  const touchXRef = useRef<number | null>(null);

  const show = useCallback((idx: number) => {
    setCurrent(((idx % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (!playing || hoverPaused) return;
    const id = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [playing, hoverPaused]);

  return (
    <section
      className="hero"
      data-hero
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocus={() => setHoverPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setHoverPaused(false);
        }
      }}
      onTouchStart={(e) => {
        touchXRef.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchXRef.current === null) return;
        const dx = e.changedTouches[0].clientX - touchXRef.current;
        if (Math.abs(dx) > 40) {
          show(current + (dx < 0 ? 1 : -1));
        }
        touchXRef.current = null;
      }}
    >
      <div className="hero-track">
        {SLIDES.map((slide, idx) => {
          const active = idx === current;
          return (
            <div
              key={slide.kicker}
              className={`hero-slide${active ? " is-active" : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${SLIDES.length}`}
              aria-hidden={!active}
            >
              <img className="hero-art" src={slide.image} alt="" />
              <div className="hero-content">
                <span className="hero-kicker">{slide.kicker}</span>
                <h2 className="hero-title">{slide.title}</h2>
                <p className="hero-text">{slide.text}</p>
                {slide.external ? (
                  <a
                    className="btn btn-light"
                    href={slide.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={active ? 0 : -1}
                  >
                    {slide.ctaLabel}{" "}
                    <svg className="ico ico-sm" aria-hidden="true">
                      <use href="#i-external" />
                    </svg>
                    <span className="sr-only newtab"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link
                    className="btn btn-light"
                    href={slide.ctaHref}
                    tabIndex={active ? 0 : -1}
                  >
                    {slide.ctaLabel}{" "}
                    <svg className="ico ico-sm" aria-hidden="true">
                      <use href="#i-arrow-right" />
                    </svg>
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <button
        className="hero-arrow hero-prev"
        type="button"
        aria-label="Previous slide"
        onClick={() => show(current - 1)}
      >
        <svg className="ico" aria-hidden="true">
          <use href="#i-chev-left" />
        </svg>
      </button>
      <button
        className="hero-arrow hero-next"
        type="button"
        aria-label="Next slide"
        onClick={() => show(current + 1)}
      >
        <svg className="ico" aria-hidden="true">
          <use href="#i-chev-right" />
        </svg>
      </button>

      <div className="hero-controls">
        <ul className="hero-dots">
          {SLIDES.map((slide, idx) => (
            <li key={slide.kicker}>
              <button
                type="button"
                className="hero-dot"
                aria-label={`Show slide ${idx + 1}`}
                aria-current={idx === current ? "true" : "false"}
                onClick={() => show(idx)}
              />
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="hero-pause"
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          onClick={() => setManualPlaying(!playing)}
        >
          <svg className="ico" aria-hidden="true">
            <use href={playing ? "#i-pause" : "#i-play"} />
          </svg>
        </button>
      </div>
    </section>
  );
}
