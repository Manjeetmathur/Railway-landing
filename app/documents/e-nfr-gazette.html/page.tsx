import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "E-NFR Gazette",
  description: "Electronic gazette of Northeast Frontier Railway.",
};

export default function ENfrGazettePage() {
  return (
    <>
      <PageBanner
        title="E-NFR Gazette"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Documents", href: "/documents/reports.html" }, { label: "E-NFR Gazette" }]}
        subnavGroup="documents"
        currentPath="/documents/e-nfr-gazette.html"
      />
      <div className="container page-body">
        <div className="empty-state"><svg aria-hidden="true" className="ico"><use href="#i-book" /></svg><p><strong>No issues of the E-NFR Gazette have been published here yet.</strong></p><p>Please check again later, or see <Link href="/documents/notification.html">Notifications</Link>.</p></div>
        <PageMeta />
      </div>
    </>
  );
}
