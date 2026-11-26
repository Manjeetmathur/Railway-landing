import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "System Map",
  description: "System map of Northeast Frontier Railway and a schematic of its divisions.",
};

export default function SystemMapPage() {
  return (
    <>
      <PageBanner
        title="System Map"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Connect", href: "/connect/directory.html" }, { label: "System Map" }]}
        subnavGroup="connect"
        currentPath="/connect/system-map.html"
      />
      <div className="container page-body">
        <p className="lead prose">The system map shows the routes, junctions and divisional boundaries of Northeast Frontier Railway. The schematic below shows the order of the divisional headquarters from west to east.</p>
        <div aria-label="Schematic: divisional headquarters from west to east - Katihar, Alipurduar, Rangiya, Maligaon (zonal headquarters), Lumding and Tinsukia" className="zone-strip" role="img"><svg aria-hidden="true" viewBox="0 0 960 150"><line className="zs-line" x1="60" x2="900" y1="60" y2="60"></line><circle className="zs-stop" cx="60" cy="60" r="14"></circle><circle className="zs-stop" cx="230" cy="60" r="14"></circle><circle className="zs-stop" cx="400" cy="60" r="14"></circle><circle className="zs-hq" cx="540" cy="60" r="16"></circle><circle className="zs-stop" cx="700" cy="60" r="14"></circle><circle className="zs-stop" cx="900" cy="60" r="14"></circle><text className="zs-name" textAnchor="middle" x="60" y="104">Katihar</text><text className="zs-sub" textAnchor="middle" x="60" y="124">Bihar</text><text className="zs-name" textAnchor="middle" x="230" y="104">Alipurduar</text><text className="zs-sub" textAnchor="middle" x="230" y="124">West Bengal</text><text className="zs-name" textAnchor="middle" x="400" y="104">Rangiya</text><text className="zs-sub" textAnchor="middle" x="400" y="124">Assam</text><text className="zs-name" textAnchor="middle" x="540" y="30">Maligaon (HQ)</text><text className="zs-sub" textAnchor="middle" x="540" y="104">Guwahati</text><text className="zs-name" textAnchor="middle" x="700" y="104">Lumding</text><text className="zs-sub" textAnchor="middle" x="700" y="124">Assam</text><text className="zs-name" textAnchor="middle" x="900" y="104">Tinsukia</text><text className="zs-sub" textAnchor="middle" x="900" y="124">Assam</text></svg></div>
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-map" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">System Map</h3><p className="doc-card-desc">Route map of Northeast Frontier Railway</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/connect/custom-view/preview/33" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: System Map</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/connect/custom-view/preview/33" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-layers" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Our Divisions</h3><p className="doc-card-desc">About the five divisions</p></div><div className="doc-card-actions"><Link className="btn-view" href="/ministry/our-division.html"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>Open<span className="sr-only">: Our Divisions</span></Link><Link aria-hidden="true" className="btn-go" href="/ministry/our-division.html" tabIndex={-1}><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg></Link></div></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
