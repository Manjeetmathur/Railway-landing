import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Press Release",
  description: "Press releases issued by the Public Relations wing of Northeast Frontier Railway.",
};

export default function PressReleasePage() {
  return (
    <>
      <PageBanner
        title="Press Release"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Documents", href: "/documents/reports.html" }, { label: "Press Release" }]}
        subnavGroup="documents"
        currentPath="/documents/press-release.html"
      />
      <div className="container page-body">
        <div className="table-wrap"><table className="data-table"><caption className="sr-only">Press releases</caption><thead><tr><th scope="col">Title</th><th scope="col">Published date</th><th scope="col">Type / size</th><th scope="col">View</th></tr></thead><tbody><tr><td>Press Release</td><td>—</td><td>—</td><td><a className="btn-view" href="https://nfr.indianrailways.gov.in/documents/press-release/preview/390" rel="noopener noreferrer" target="_blank">View<span className="sr-only"> press release</span><span className="sr-only newtab"> (opens in a new tab)</span></a></td></tr><tr><td>Press Release</td><td>—</td><td>—</td><td><a className="btn-view" href="https://nfr.indianrailways.gov.in/documents/press-release/preview/383" rel="noopener noreferrer" target="_blank">View<span className="sr-only"> press release</span><span className="sr-only newtab"> (opens in a new tab)</span></a></td></tr></tbody></table></div>
        <p className="muted">Showing 1-2 of 2. Press releases of the Ministry of Railways are also published by the <a href="https://pib.gov.in/" rel="noopener noreferrer" target="_blank">Press Information Bureau<span className="sr-only newtab"> (opens in a new tab)</span></a>.</p>
        <PageMeta />
      </div>
    </>
  );
}
