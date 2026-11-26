import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "ZRTI Alipurduar",
  description: "Zonal Railway Training Institute, Alipurduar - training of railway staff of Northeast Frontier Railway.",
};

export default function ZrtiAlipurduarPage() {
  return (
    <>
      <PageBanner
        title="ZRTI Alipurduar"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Connect", href: "/connect/directory.html" }, { label: "ZRTI Alipurduar" }]}
        subnavGroup="connect"
        currentPath="/connect/zrti-alipurduar.html"
      />
      <div className="container page-body">
        <p className="lead prose">The Zonal Railway Training Institute (ZRTI) at Alipurduar trains the staff of Northeast Frontier Railway. It runs induction courses for newly recruited staff and refresher and promotional courses for serving staff in train operations, commercial work, safety rules and related subjects.</p>
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-cap" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">ZRTI Alipurduar</h3><p className="doc-card-desc">Courses, notices and information</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/connect/custom/ZRTI Alipurduar/preview/1094" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: ZRTI Alipurduar</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/connect/custom/ZRTI Alipurduar/preview/1094" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
