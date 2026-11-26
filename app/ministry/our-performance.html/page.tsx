import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Our Performance",
  description: "Performance booklets and achievement reports of Northeast Frontier Railway and Indian Railways.",
};

export default function OurPerformancePage() {
  return (
    <>
      <PageBanner
        title="Our Performance"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Ministry", href: "/ministry/about-us.html" }, { label: "Our Performance" }]}
        subnavGroup="ministry"
        currentPath="/ministry/our-performance.html"
      />
      <div className="container page-body">
        <p className="lead prose">Booklets and reports on the performance of Northeast Frontier Railway - passenger and freight traffic, infrastructure projects, safety and passenger amenities - and on the achievements of Indian Railways as a whole.</p>
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-chart" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">NFR Performance Booklet</h3><p className="doc-card-desc">Key achievements and statistics of the zone</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/ministry/our-performance/preview/32" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: NFR Performance Booklet</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/ministry/our-performance/preview/32" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-book" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Five Years Achievement of IR & Coal</h3><p className="doc-card-desc">Achievements of the Ministries of Railways and Coal</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/ministry/our-performance/preview/35" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Five Years Achievement of IR & Coal</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/ministry/our-performance/preview/35" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-book" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">4 Years of Rail & Coal Booklet</h3><p className="doc-card-desc">Also listed under Publications</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/documents/publications/preview/378" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: 4 Years of Rail & Coal Booklet</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/documents/publications/preview/378" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
