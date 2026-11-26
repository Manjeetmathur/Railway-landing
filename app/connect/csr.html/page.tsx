import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "CSR",
  description: "Corporate Social Responsibility at Northeast Frontier Railway.",
};

export default function CsrPage() {
  return (
    <>
      <PageBanner
        title="CSR"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Connect", href: "/connect/directory.html" }, { label: "CSR" }]}
        subnavGroup="connect"
        currentPath="/connect/csr.html"
      />
      <div className="container page-body">
        <div className="empty-state"><svg aria-hidden="true" className="ico"><use href="#i-heart" /></svg><p><strong>No CSR information has been published in this section yet.</strong></p><p>Please check again later.</p></div>
        <PageMeta />
      </div>
    </>
  );
}
