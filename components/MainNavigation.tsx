"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { getActiveNavSection, MAIN_NAV } from "@/lib/navigation";

export function MainNavigation() {
  const pathname = usePathname() || "/";
  const activeSection = getActiveNavSection(pathname);
  const [navState, setNavState] = useState<{
    path: string;
    mobileOpen: boolean;
    openSub: string | null;
  }>({ path: pathname, mobileOpen: false, openSub: null });
  const navRef = useRef<HTMLElement>(null);

  const mobileOpen = navState.path === pathname ? navState.mobileOpen : false;
  const openSub = navState.path === pathname ? navState.openSub : null;

  useLayoutEffect(() => {
    return () => {
      setNavState({ path: pathname, mobileOpen: false, openSub: null });
    };
  }, [pathname]);

  useEffect(() => {
    const isDesktop = () =>
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 900px)").matches;

    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target && !target.closest(".main-nav")) {
        setNavState((prev) => ({
          path: pathname,
          mobileOpen: isDesktop() ? prev.mobileOpen : false,
          openSub: null,
        }));
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setNavState((prev) => {
          if (prev.openSub && navRef.current) {
            const btn = navRef.current.querySelector<HTMLButtonElement>(
              `[aria-controls="sub-${prev.openSub}"]`
            );
            btn?.focus();
          }
          return { path: pathname, mobileOpen: prev.mobileOpen, openSub: null };
        });
      }
    };

    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [pathname]);

  const isDesktop = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(min-width: 900px)").matches;

  return (
    <nav className="main-nav" aria-label="Main menu" ref={navRef}>
      <div className="container nav-bar">
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={mobileOpen}
          aria-controls="nav-menu"
          onClick={() => {
            const nextOpen = !mobileOpen;
            setNavState({
              path: pathname,
              mobileOpen: nextOpen,
              openSub: nextOpen ? openSub : null,
            });
          }}
        >
          <svg className="ico" aria-hidden="true">
            <use href="#i-menu" />
          </svg>
          <span>Menu</span>
        </button>

        <ul className={`nav-menu${mobileOpen ? " is-open" : ""}`} id="nav-menu">
          {MAIN_NAV.map((item) => {
            const isActive = activeSection === item.id;
            const isSubOpen = openSub === item.id;

            if (!item.subItems) {
              return (
                <li className="nav-item" key={item.id}>
                  <Link
                    className={`nav-link${isActive ? " is-active" : ""}`}
                    href={item.href!}
                    aria-current={
                      isActive &&
                        (item.id === "home" || pathname === "/ministry/results.html")
                        ? "page"
                        : undefined
                    }
                    onClick={() =>
                      setNavState({ path: pathname, mobileOpen: false, openSub: null })
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              );
            }

            return (
              <li
                key={item.id}
                className={`nav-item has-sub${isSubOpen ? " is-open" : ""}`}
                onMouseLeave={(e) => {
                  if (
                    isDesktop() &&
                    isSubOpen &&
                    !e.currentTarget.contains(document.activeElement)
                  ) {
                    setNavState({ path: pathname, mobileOpen, openSub: null });
                  }
                }}
                onBlur={(e) => {
                  if (
                    isDesktop() &&
                    !e.currentTarget.contains(e.relatedTarget as Node | null)
                  ) {
                    setNavState({ path: pathname, mobileOpen, openSub: null });
                  }
                }}
              >
                <button
                  type="button"
                  className={`nav-link${isActive ? " is-active" : ""}`}
                  aria-expanded={isSubOpen}
                  aria-controls={`sub-${item.id}`}
                  onClick={() =>
                    setNavState({
                      path: pathname,
                      mobileOpen,
                      openSub: openSub === item.id ? null : item.id,
                    })
                  }
                >
                  {item.label}
                  <svg className="ico ico-sm" aria-hidden="true">
                    <use href="#i-chev-down" />
                  </svg>
                </button>
                <ul className="sub-menu" id={`sub-${item.id}`}>
                  {item.subItems.map((sub) => {
                    const isSubActive = pathname === sub.href;
                    return (
                      <li key={sub.href + sub.label}>
                        {sub.external ? (
                          <a
                            href={sub.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {sub.label}
                            <span className="sr-only newtab"> (opens in a new tab)</span>
                          </a>
                        ) : (
                          <Link
                            href={sub.href}
                            aria-current={isSubActive ? "page" : undefined}
                            onClick={() =>
                              setNavState({
                                path: pathname,
                                mobileOpen: false,
                                openSub: null,
                              })
                            }
                          >
                            {sub.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
