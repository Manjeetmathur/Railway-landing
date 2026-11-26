"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { FormEvent, useEffect, useRef, useState } from "react";

export function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);
  const [a11yOpen, setA11yOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && inputRef.current) {
      const q = new URLSearchParams(window.location.search).get("q") || "";
      inputRef.current.value = q;
    }
  }, [pathname]);

  useEffect(() => {
    const onState = (e: Event) => {
      const detail = (e as CustomEvent<{ open: boolean }>).detail;
      setA11yOpen(!!detail?.open);
    };
    window.addEventListener("nfr:a11y-state", onState);
    return () => window.removeEventListener("nfr:a11y-state", onState);
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = (inputRef.current?.value || "").trim();
    router.push(trimmed ? `/search.html?q=${encodeURIComponent(trimmed)}` : "/search.html");
  };

  return (
    <header className="site-header">
      <div className="container header-top">
        <Link className="brand" href="/index-2.html">
          <img
            className="brand-logo"
            src="/assets/images/emblem.png"
            alt="State Emblem of India"
            width={40}
            height={68}
          />
          <span className="brand-text">
            <span className="brand-gov">
              <span lang="hi">भारत सरकार</span>{" "}
              <span className="brand-sep" aria-hidden="true">
                |
              </span>{" "}
              Government of India
            </span>
            <span className="brand-ministry">Ministry of Railways</span>
            <span className="brand-zone">Northeast Frontier Railway</span>
          </span>
        </Link>

        <form
          className="header-search"
          action="/search.html"
          method="get"
          role="search"
          onSubmit={handleSubmit}
        >
          <label className="sr-only" htmlFor="site-q">
            Search this website
          </label>
          <input
            ref={inputRef}
            id="site-q"
            name="q"
            type="search"
            placeholder="Keyword Search"
            autoComplete="off"
          />
          <button type="submit" className="header-search-btn">
            <svg className="ico" aria-hidden="true">
              <use href="#i-search" />
            </svg>
            <span className="sr-only">Search</span>
          </button>
        </form>

        <div className="header-tools">
          <a
            className="btn-old"
            href="https://oldnfr.indianrailways.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg className="ico ico-sm" aria-hidden="true">
              <use href="#i-history" />
            </svg>
            Old Website
            <svg className="ico ico-xs" aria-hidden="true">
              <use href="#i-external" />
            </svg>
            <span className="sr-only newtab"> (opens in a new tab)</span>
          </a>
          <ul className="tool-icons">
            <li>
              <a className="tool-btn" href="#main" title="Skip to main content">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-skip" />
                </svg>
                <span className="sr-only">Skip to main content</span>
              </a>
            </li>
            <li>
              <button
                type="button"
                className="tool-btn"
                data-a11y-open
                aria-controls="a11y-panel"
                aria-expanded={a11yOpen}
                title="Accessibility options"
                onClick={(e) => {
                  e.stopPropagation();
                  window.dispatchEvent(new CustomEvent("nfr:a11y-toggle"));
                }}
              >
                <svg className="ico" aria-hidden="true">
                  <use href="#i-a11y" />
                </svg>
                <span className="sr-only">Accessibility options</span>
              </button>
            </li>
          </ul>
        </div>

        <a
          className="ir-logo"
          href="https://indianrailways.gov.in/"
          title="Indian Railways"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/assets/images/indian-railways-logo.png"
            alt="Indian Railways"
            width={64}
            height={64}
          />
          <span className="sr-only newtab"> (opens in a new tab)</span>
        </a>
      </div>
    </header>
  );
}
