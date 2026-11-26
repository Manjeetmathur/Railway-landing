"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Fragment, useMemo, useState } from "react";
import { NFR_SEARCH_INDEX } from "@/lib/search-index";

function highlightText(text: string, terms: string[]) {
  if (!terms.length) return text;
  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(re);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? <mark key={idx}>{part}</mark> : <Fragment key={idx}>{part}</Fragment>
  );
}

export function SearchPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const qParam = (searchParams.get("q") || "").trim();
  const [draft, setDraft] = useState<{ base: string; val: string }>({
    base: qParam,
    val: qParam,
  });
  const inputVal = draft.base === qParam ? draft.val : qParam;

  const { summary, results, terms } = useMemo(() => {
    if (!qParam) {
      return {
        summary: "Type a word or phrase above to search the pages of this website.",
        results: [] as { title: string; url: string; section: string; snippet: string }[],
        terms: [] as string[],
      };
    }

    const activeTerms = qParam.toLowerCase().split(/\s+/).filter(Boolean);
    const scored = NFR_SEARCH_INDEX.map((p) => {
      const t = p.t.toLowerCase();
      const x = p.x.toLowerCase();
      const s = p.s.toLowerCase();
      let score = 0;
      let all = true;
      for (const term of activeTerms) {
        let hit = false;
        if (t.indexOf(term) !== -1) {
          score += 10;
          hit = true;
        }
        if (s.indexOf(term) !== -1) {
          score += 3;
          hit = true;
        }
        const n = x.split(term).length - 1;
        if (n) {
          score += Math.min(n, 5);
          hit = true;
        }
        if (!hit) all = false;
      }
      return { p, score: all ? score : 0 };
    })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score);

    const mapped = scored.map(({ p }) => {
      const lx = p.x.toLowerCase();
      let pos = -1;
      for (const term of activeTerms) {
        const i = lx.indexOf(term);
        if (i !== -1 && (pos === -1 || i < pos)) pos = i;
      }
      const startAt = Math.max(0, pos - 80);
      const snippet =
        (startAt > 0 ? "…" : "") +
        p.x.substr(startAt, 240) +
        (p.x.length > startAt + 240 ? "…" : "");
      return {
        title: p.t,
        url: p.u.startsWith("/") ? p.u : `/${p.u}`,
        section: p.s,
        snippet,
      };
    });

    return {
      summary: `${mapped.length} ${mapped.length === 1 ? "page" : "pages"} found for “${qParam}”.`,
      results: mapped,
      terms: activeTerms,
    };
  }, [qParam]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = inputVal.trim();
    router.push(trimmed ? `/search.html?q=${encodeURIComponent(trimmed)}` : "/search.html");
  };

  return (
    <>
      <form
        className="search-form-lg"
        action="/search.html"
        method="get"
        role="search"
        onSubmit={onSubmit}
      >
        <label className="sr-only" htmlFor="search-q">
          Search this website
        </label>
        <input
          id="search-q"
          name="q"
          type="search"
          placeholder="Search pages, documents, services..."
          value={inputVal}
          onChange={(e) => setDraft({ base: qParam, val: e.target.value })}
        />
        <button type="submit" className="btn btn-primary">
          <svg className="ico ico-sm" aria-hidden="true">
            <use href="#i-search" />
          </svg>
          Search
        </button>
      </form>
      <p className="muted" data-search-summary aria-live="polite">
        {summary}
      </p>
      <ol className="results" data-search-results>
        {results.map((r) => (
          <li className="result" key={r.url}>
            <span className="result-section">{r.section}</span>
            <Link href={r.url}>{highlightText(r.title, terms)}</Link>
            <p>{highlightText(r.snippet, terms)}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
