import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Freight Marketing",
  description: "Freight business with Northeast Frontier Railway - freight marketing, RailSAHAY and FOIS.",
};

export default function FreightMarketingPage() {
  return (
    <>
      <PageBanner
        title="Freight Marketing"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Connect", href: "/connect/directory.html" }, { label: "Freight Marketing" }]}
        subnavGroup="connect"
        currentPath="/connect/freight-marketing.html"
      />
      <div className="container page-body">
        <p className="lead prose">NFR carries bulk and parcel traffic into and out of the north-east. Customers can register, place wagon demands, pay freight and track consignments online, and the freight marketing team helps new customers move their traffic to rail.</p>
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-truck" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Freight Marketing</h3><p className="doc-card-desc">Freight marketing information of NFR</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/connect/custom/Freight Marketing/preview/365" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Freight Marketing</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/connect/custom/Freight Marketing/preview/365" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-globe" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">RailSAHAY</h3><p className="doc-card-desc">Online freight business portal of Indian Railways</p></div><div className="doc-card-actions"><a className="btn-view" href="https://www.fois.indianrail.gov.in/RailSAHAY/index.jsp" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>Open<span className="sr-only">: RailSAHAY</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://www.fois.indianrail.gov.in/RailSAHAY/index.jsp" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-clipboard" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">EOI - Freight</h3><p className="doc-card-desc">Expression of Interest for freight business</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/offerings/tenders-related/preview/373" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: EOI - Freight</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/offerings/tenders-related/preview/373" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-users" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Consultants for Private Sidings</h3><p className="doc-card-desc">Empanelled consultants for private siding works</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/offerings/tenders-related/preview/372" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Consultants for Private Sidings</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/offerings/tenders-related/preview/372" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
