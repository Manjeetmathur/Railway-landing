import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Railway Museum Of NFR",
  description: "Railway heritage and museums of Northeast Frontier Railway.",
};

export default function RailwayMuseumOfNfrPage() {
  return (
    <>
      <PageBanner
        title="Railway Museum Of NFR"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Media", href: "/media/railway-museum.html" }, { label: "Railway Museum Of NFR" }]}
        subnavGroup="media"
        currentPath="/media/railway-museum.html"
      />
      <div className="container page-body">
        <p className="lead prose">Railways reached the north-east in the late nineteenth century, and NFR preserves that history through museums and heritage displays of vintage locomotives, coaches, signalling equipment, tools, photographs and records from the early railway companies of the region.</p>
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-museum" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Railway Museum Of NFR</h3><p className="doc-card-desc">Museums and heritage galleries of the zone</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/media/custom/Railway Museum Of NFR/preview/36" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Railway Museum Of NFR</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/media/custom/Railway Museum Of NFR/preview/36" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-mountain" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Darjeeling Himalayan Railway</h3><p className="doc-card-desc">UNESCO World Heritage narrow-gauge railway</p></div><div className="doc-card-actions"><Link className="btn-view" href="/connect/darjeeling-himalayan-railway.html"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>Read<span className="sr-only">: Darjeeling Himalayan Railway</span></Link><Link aria-hidden="true" className="btn-go" href="/connect/darjeeling-himalayan-railway.html" tabIndex={-1}><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg></Link></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-globe" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Explore Rail Heritage Online</h3><p className="doc-card-desc">Indian Railways heritage collection on Google Arts & Culture</p></div><div className="doc-card-actions"><a className="btn-view" href="https://artsandculture.google.com/project/indian-railways" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>Open<span className="sr-only">: Explore Rail Heritage Online</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://artsandculture.google.com/project/indian-railways" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
