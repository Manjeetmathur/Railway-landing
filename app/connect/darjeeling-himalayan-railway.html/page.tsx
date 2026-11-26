import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Darjeeling Himalayan Railway",
  description: "The Darjeeling Himalayan Railway - the \"Toy Train\" from New Jalpaiguri to Darjeeling, a UNESCO World Heritage Site.",
};

export default function DarjeelingHimalayanRailwayPage() {
  return (
    <>
      <PageBanner
        title="Darjeeling Himalayan Railway"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Connect", href: "/connect/directory.html" }, { label: "Darjeeling Himalayan Railway" }]}
        subnavGroup="connect"
        currentPath="/connect/darjeeling-himalayan-railway.html"
      />
      <div className="container page-body">
        <div className="content-grid"><div className="prose"><p className="lead">The Darjeeling Himalayan Railway (DHR), known everywhere as the &quot;Toy Train&quot;, is a narrow-gauge mountain railway that climbs from the plains at New Jalpaiguri to the hill town of Darjeeling.</p><p>Opened to Darjeeling in 1881, the line uses loops and zig-zag reverses to gain height on steep hillsides, crossing roads and running through busy hill bazaars on the way. Its best-known spots include the Batasia Loop below Darjeeling and Ghum, one of the highest railway stations in India.</p><p>In 1999 the DHR became the first railway in India to be inscribed as a UNESCO World Heritage Site; the inscription was later extended to cover the Nilgiri Mountain Railway and the Kalka-Shimla Railway as &quot;Mountain Railways of India&quot;. The railway is maintained by Northeast Frontier Railway, and steam and diesel joy rides around Darjeeling remain popular with visitors.</p><h2>Plan your trip</h2><ul><li>Book tickets, including joy rides, on <a href="https://www.irctc.co.in/nget/train-search" rel="noopener noreferrer" target="_blank">IRCTC<span className="sr-only newtab"> (opens in a new tab)</span></a> or at reservation counters.</li><li>Check timings on the <a href="https://enquiry.indianrail.gov.in/mntes/" rel="noopener noreferrer" target="_blank">National Train Enquiry System<span className="sr-only newtab"> (opens in a new tab)</span></a> before you travel - mountain services can be affected by weather.</li></ul></div><aside><ul className="fact-grid"><li className="fact"><b>1881</b><span>Line opened to Darjeeling</span></li><li className="fact"><b>2 ft (610 mm)</b><span>Track gauge</span></li><li className="fact"><b>About 88 km</b><span>New Jalpaiguri to Darjeeling</span></li><li className="fact"><b>1999</b><span>UNESCO World Heritage Site</span></li></ul></aside></div>
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-mountain" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Darjeeling Himalayan Railway</h3><p className="doc-card-desc">DHR information from NFR</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/connect/custom/Darjeeling Himalayan Railway/preview/369" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Darjeeling Himalayan Railway</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/connect/custom/Darjeeling Himalayan Railway/preview/369" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
