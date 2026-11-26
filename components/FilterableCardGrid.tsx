"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export interface CardItem {
  title: string;
  description: string;
  href: string;
  icon: string;
  actionLabel?: string;
  external?: boolean;
}

interface FilterableCardGridProps {
  items: CardItem[];
  searchPlaceholder: string;
  searchLabel: string;
  emptyMessage: string;
  cols?: 2 | 3;
  enableFilter?: boolean;
}

export function DocCard({ item }: { item: CardItem }) {
  const actionLabel = item.actionLabel || "View";
  return (
    <li className="doc-card" data-filter-item>
      <span className="doc-card-ico" aria-hidden="true">
        <svg className="ico">
          <use href={item.icon} />
        </svg>
      </span>
      <div className="doc-card-body">
        <h3 className="doc-card-title">{item.title}</h3>
        {item.description && <p className="doc-card-desc">{item.description}</p>}
      </div>
      <div className="doc-card-actions">
        {item.external ? (
          <>
            <a
              className="btn-view"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="ico ico-sm" aria-hidden="true">
                <use href="#i-eye" />
              </svg>
              {actionLabel}
              <span className="sr-only">: {item.title}</span>
              <span className="sr-only newtab"> (opens in a new tab)</span>
            </a>
            <a
              className="btn-go"
              href={item.href}
              tabIndex={-1}
              aria-hidden="true"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="ico ico-sm">
                <use href="#i-arrow-right" />
              </svg>
            </a>
          </>
        ) : (
          <>
            <Link className="btn-view" href={item.href}>
              <svg className="ico ico-sm" aria-hidden="true">
                <use href="#i-eye" />
              </svg>
              {actionLabel}
              <span className="sr-only">: {item.title}</span>
            </Link>
            <Link
              className="btn-go"
              href={item.href}
              tabIndex={-1}
              aria-hidden="true"
            >
              <svg className="ico ico-sm">
                <use href="#i-arrow-right" />
              </svg>
            </Link>
          </>
        )}
      </div>
    </li>
  );
}

export function FilterableCardGrid({
  items,
  searchPlaceholder,
  searchLabel,
  emptyMessage,
  cols = 2,
  enableFilter = true,
}: FilterableCardGridProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.title.toLowerCase().includes(q) ||
        it.description.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <>
      {enableFilter && (
        <div className="list-tools">
          <label className="list-search">
            <svg className="ico" aria-hidden="true">
              <use href="#i-search" />
            </svg>
            <span className="sr-only">{searchLabel}</span>
            <input
              type="search"
              placeholder={searchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <span className="list-count" aria-live="polite">
            Showing {filtered.length} of {items.length}
          </span>
        </div>
      )}

      <ul className={`card-grid${cols === 3 ? " cols-3" : ""}`}>
        {filtered.map((item) => (
          <DocCard key={item.title + item.href} item={item} />
        ))}
      </ul>

      {enableFilter && (
        <div
          className={`empty-state no-results${filtered.length === 0 ? " is-visible" : ""}`}
        >
          <svg className="ico" aria-hidden="true">
            <use href="#i-search" />
          </svg>
          <p>{emptyMessage}</p>
        </div>
      )}
    </>
  );
}
