import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Reports",
  description: "Reports published by Northeast Frontier Railway.",
};

export default function ReportsPage() {
  return (
    <>
      <PageBanner
        title="Reports"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Documents", href: "/documents/reports.html" }, { label: "Reports" }]}
        subnavGroup="documents"
        currentPath="/documents/reports.html"
      />
      <div className="container page-body">
        <div className="empty-state"><svg aria-hidden="true" className="ico"><use href="#i-doc" /></svg><p><strong>No reports have been published in this section yet.</strong></p><p>Performance booklets and other reports are available under <Link href="/ministry/our-performance.html">Our Performance</Link> and <Link href="/documents/publications.html">Publications</Link>.</p></div>
        <PageMeta />
      </div>
    </>
  );
}
