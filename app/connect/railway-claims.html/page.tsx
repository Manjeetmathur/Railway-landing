import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Railway Claims",
  description: "Claims against Northeast Frontier Railway for loss or damage of goods and luggage, and the Railway Claims Tribunal.",
};

export default function RailwayClaimsPage() {
  return (
    <>
      <PageBanner
        title="Railway Claims"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Connect", href: "/connect/directory.html" }, { label: "Railway Claims" }]}
        subnavGroup="connect"
        currentPath="/connect/railway-claims.html"
      />
      <div className="container page-body">
        <div className="prose"><p className="lead">If goods, parcels or luggage booked with the railway are lost, damaged or not delivered, you can lodge a claim for compensation with the Claims Office of Northeast Frontier Railway.</p><ul><li>Under Section 106 of the Railways Act, 1989, notice of the claim must be served within six months from the date the consignment was entrusted to the railway.</li><li>Keep the railway receipt, invoice and any assessment or damage certificate - they are needed to process the claim.</li><li>If the claim is not settled to your satisfaction, you may approach the Railway Claims Tribunal, which also decides compensation for railway accidents and untoward incidents.</li></ul></div>
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-scales" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Railway Claims</h3><p className="doc-card-desc">Claims information of NFR</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/connect/custom/Railway Claims/preview/366" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Railway Claims</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/connect/custom/Railway Claims/preview/366" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
