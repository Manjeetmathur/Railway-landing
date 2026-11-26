import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Publications",
  description: "Booklets and publications of Northeast Frontier Railway.",
};

export default function PublicationsPage() {
  return (
    <>
      <PageBanner
        title="Publications"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Documents", href: "/documents/reports.html" }, { label: "Publications" }]}
        subnavGroup="documents"
        currentPath="/documents/publications.html"
      />
      <div className="container page-body">
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-book" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">4 Years of Rail & Coal Booklet</h3><p className="doc-card-desc">Achievements of the Ministries of Railways and Coal</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/documents/publications/preview/378" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: 4 Years of Rail & Coal Booklet</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/documents/publications/preview/378" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-chart" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">NFR Performance Booklet</h3><p className="doc-card-desc">Key achievements and statistics of the zone</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/ministry/our-performance/preview/32" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: NFR Performance Booklet</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/ministry/our-performance/preview/32" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-book" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Five Years Achievement of IR & Coal</h3><p className="doc-card-desc">Five-year achievements of Indian Railways and Coal</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/ministry/our-performance/preview/35" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Five Years Achievement of IR & Coal</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/ministry/our-performance/preview/35" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
