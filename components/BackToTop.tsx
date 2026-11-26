"use client";

import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY >= 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    const main = document.getElementById("main");
    if (main) {
      main.focus({ preventScroll: true });
    }
  };

  return (
    <button
      type="button"
      className="to-top"
      aria-label="Back to top"
      hidden={!visible}
      onClick={handleClick}
    >
      <svg className="ico" aria-hidden="true">
        <use href="#i-arrow-up" />
      </svg>
    </button>
  );
}
