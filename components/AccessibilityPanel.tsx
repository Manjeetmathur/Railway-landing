"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

interface A11ySettings {
  fs?: number;
  dark?: boolean;
  invert?: boolean;
  sat?: boolean;
  links?: boolean;
  noimg?: boolean;
  cursor?: boolean;
}

const STORAGE_KEY = "nfr-a11y";
const FLAGS: (keyof Omit<A11ySettings, "fs">)[] = [
  "dark",
  "invert",
  "sat",
  "links",
  "noimg",
  "cursor",
];

const EMPTY_RAW = "{}";
let cachedRaw = EMPTY_RAW;
let cachedParsed: A11ySettings = {};

function getSettingsSnapshot(): A11ySettings {
  if (typeof window === "undefined") return cachedParsed;
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || EMPTY_RAW;
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedParsed = JSON.parse(raw) || {};
    }
  } catch {
    // storage unavailable
  }
  return cachedParsed;
}

function getServerSnapshot(): A11ySettings {
  return cachedParsed;
}

function subscribeSettings(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("nfr:a11y-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("nfr:a11y-change", callback);
  };
}

function applyToDom(settings: A11ySettings) {
  const root = document.documentElement;
  root.style.fontSize = settings.fs ? `${settings.fs}%` : "";
  for (const k of FLAGS) {
    root.classList.toggle(`a11y-${k}`, !!settings[k]);
  }
}

export function AccessibilityPanel() {
  const [open, setOpen] = useState(false);
  const settings = useSyncExternalStore(
    subscribeSettings,
    getSettingsSnapshot,
    getServerSnapshot
  );
  const panelRef = useRef<HTMLDivElement>(null);
  const firstBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    applyToDom(settings);
  }, [settings]);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("nfr:a11y-state", { detail: { open } }));
    if (open) {
      firstBtnRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    const onToggle = () => setOpen((prev) => !prev);
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (
        panelRef.current &&
        !panelRef.current.hidden &&
        target &&
        !panelRef.current.contains(target) &&
        !target.closest("[data-a11y-open]")
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen((prev) => {
          if (prev) {
            const opener = document.querySelector<HTMLButtonElement>("[data-a11y-open]");
            opener?.focus();
          }
          return false;
        });
      }
    };

    window.addEventListener("nfr:a11y-toggle", onToggle);
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("nfr:a11y-toggle", onToggle);
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const updateSettings = (next: A11ySettings) => {
    const cleaned = { ...next };
    if (cleaned.fs === 100) {
      delete cleaned.fs;
    }
    applyToDom(cleaned);
    try {
      const serialized = JSON.stringify(cleaned);
      cachedRaw = serialized;
      cachedParsed = cleaned;
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      cachedParsed = cleaned;
    }
    window.dispatchEvent(new CustomEvent("nfr:a11y-change"));
  };

  const handleAction = (action: string) => {
    const fs = settings.fs || 100;
    if (action === "font-inc") {
      updateSettings({ ...settings, fs: Math.min(fs + 10, 140) });
    } else if (action === "font-dec") {
      updateSettings({ ...settings, fs: Math.max(fs - 10, 80) });
    } else if (action === "font-reset") {
      const copy = { ...settings };
      delete copy.fs;
      updateSettings(copy);
    } else if (action === "reset") {
      updateSettings({});
    } else {
      const key = action as keyof Omit<A11ySettings, "fs">;
      updateSettings({ ...settings, [key]: !settings[key] });
    }
  };

  return (
    <div
      ref={panelRef}
      className="a11y-panel"
      id="a11y-panel"
      role="dialog"
      aria-labelledby="a11y-title"
      hidden={!open}
    >
      <div className="a11y-head">
        <h2 id="a11y-title">Accessibility Controls</h2>
        <button
          ref={firstBtnRef}
          type="button"
          className="a11y-close"
          data-a11y-close
          onClick={() => {
            setOpen(false);
            const opener = document.querySelector<HTMLButtonElement>("[data-a11y-open]");
            opener?.focus();
          }}
        >
          <svg className="ico" aria-hidden="true">
            <use href="#i-close" />
          </svg>
          <span className="sr-only">Close accessibility panel</span>
        </button>
      </div>

      <p className="a11y-label">Text size</p>
      <div className="a11y-size">
        <button
          type="button"
          data-a11y="font-dec"
          aria-label="Decrease text size"
          onClick={() => handleAction("font-dec")}
        >
          A<span aria-hidden="true">−</span>
        </button>
        <button
          type="button"
          data-a11y="font-reset"
          aria-label="Normal text size"
          onClick={() => handleAction("font-reset")}
        >
          A
        </button>
        <button
          type="button"
          data-a11y="font-inc"
          aria-label="Increase text size"
          onClick={() => handleAction("font-inc")}
        >
          A<span aria-hidden="true">+</span>
        </button>
      </div>

      <p className="a11y-label">Display</p>
      <div className="a11y-grid">
        <button
          type="button"
          data-a11y="dark"
          aria-pressed={!!settings.dark}
          onClick={() => handleAction("dark")}
        >
          <svg className="ico" aria-hidden="true">
            <use href="#i-contrast" />
          </svg>
          Dark Contrast
        </button>
        <button
          type="button"
          data-a11y="invert"
          aria-pressed={!!settings.invert}
          onClick={() => handleAction("invert")}
        >
          <svg className="ico" aria-hidden="true">
            <use href="#i-invert" />
          </svg>
          Invert Colours
        </button>
        <button
          type="button"
          data-a11y="sat"
          aria-pressed={!!settings.sat}
          onClick={() => handleAction("sat")}
        >
          <svg className="ico" aria-hidden="true">
            <use href="#i-drop" />
          </svg>
          Saturation
        </button>
        <button
          type="button"
          data-a11y="links"
          aria-pressed={!!settings.links}
          onClick={() => handleAction("links")}
        >
          <svg className="ico" aria-hidden="true">
            <use href="#i-link" />
          </svg>
          Highlight Links
        </button>
        <button
          type="button"
          data-a11y="noimg"
          aria-pressed={!!settings.noimg}
          onClick={() => handleAction("noimg")}
        >
          <svg className="ico" aria-hidden="true">
            <use href="#i-image-off" />
          </svg>
          Hide Images
        </button>
        <button
          type="button"
          data-a11y="cursor"
          aria-pressed={!!settings.cursor}
          onClick={() => handleAction("cursor")}
        >
          <svg className="ico" aria-hidden="true">
            <use href="#i-cursor" />
          </svg>
          Big Cursor
        </button>
      </div>

      <button
        type="button"
        className="a11y-reset"
        data-a11y="reset"
        onClick={() => handleAction("reset")}
      >
        <svg className="ico ico-sm" aria-hidden="true">
          <use href="#i-reset" />
        </svg>
        Reset all
      </button>
    </div>
  );
}
