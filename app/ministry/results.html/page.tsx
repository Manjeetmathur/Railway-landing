import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Fragment, Suspense } from "react";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";
import { StatusChecker } from "@/components/StatusChecker";
import { getPublishedNotices } from "@/lib/db";

export const metadata: Metadata = {
  title: "Results",
  description:
    "Recruitment results and provisional panels of Northeast Frontier Railway - CEN No. RCC-01/2019 (Level - 1) and CEN No. RCC-08/2024 (Level - 1) - with online status check.",
};

async function DynamicResultsContent() {
  await connection();
  const notices = await getPublishedNotices();

  if (notices.length === 0) {
    return (
      <div className="empty-state">
        <svg className="ico" aria-hidden="true">
          <use href="#i-doc" />
        </svg>
        <p>No recruitment results or notices have been published yet.</p>
      </div>
    );
  }

  return (
    <>
      {notices.map((notice) => (
        <Fragment key={notice.slug}>
          <p className="notice-date">{notice.notice_date}</p>
          <h1 className="notice-title">{notice.headline}</h1>
          {notice.summary && <p>{notice.summary}</p>}
        </Fragment>
      ))}

      <h2 className="block-title">Check your status online</h2>
      <ul className="card-grid">
        {notices.map((notice) => (
          <li className="doc-card" data-filter-item="" key={notice.slug}>
            <span aria-hidden="true" className="doc-card-ico">
              <svg className="ico">
                <use href="#i-eye" />
              </svg>
            </span>
            <div className="doc-card-body">
              <h3 className="doc-card-title">{notice.card_title}</h3>
              <p className="doc-card-desc">{notice.card_desc}</p>
            </div>
            <div className="doc-card-actions">
              <Link className="btn-view" href={notice.status_path}>
                <svg aria-hidden="true" className="ico ico-sm">
                  <use href="#i-eye" />
                </svg>
                Check status
                <span className="sr-only">: {notice.card_title}</span>
              </Link>
              <Link
                aria-hidden="true"
                className="btn-go"
                href={notice.status_path}
                tabIndex={-1}
              >
                <svg className="ico ico-sm">
                  <use href="#i-arrow-right" />
                </svg>
              </Link>
            </div>
          </li>
        ))}
      </ul>

      <StatusChecker
        listId="all"
        captionTitle="Recruitment Result"
        notices={notices.map((n) => ({ slug: n.slug, card_title: n.card_title }))}
        showBackLink={false}
      />
    </>
  );
}

export default function ResultsPage() {
  return (
    <>
      <PageBanner
        title="Results"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Results" }]}
      />
      <div className="container page-body">
        <Suspense
          fallback={<p className="muted">Loading published recruitment results...</p>}
        >
          <DynamicResultsContent />
        </Suspense>
        <PageMeta />
      </div>
    </>
  );
}
