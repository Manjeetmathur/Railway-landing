import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Sr. Citizen Helpline",
  description: "Help for senior citizens travelling on Northeast Frontier Railway.",
};

export default function SrCitizenHelplinePage() {
  return (
    <>
      <PageBanner
        title="Sr. Citizen Helpline"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Connect", href: "/connect/directory.html" }, { label: "Sr. Citizen Helpline" }]}
        subnavGroup="connect"
        currentPath="/connect/sr-citizen-helpline.html"
      />
      <div className="container page-body">
        <ul className="contact-cards"><li className="contact-card"><svg aria-hidden="true" className="ico"><use href="#i-phone" /></svg><h3>Helpline</h3><p className="big">139</p><p>Assistance, wheelchairs and medical help at stations and on trains.</p></li><li className="contact-card"><svg aria-hidden="true" className="ico"><use href="#i-seat" /></svg><h3>Lower berths</h3><p>Lower berths are allotted to senior citizens on priority, subject to availability, when booking reserved tickets.</p></li><li className="contact-card"><svg aria-hidden="true" className="ico"><use href="#i-user" /></svg><h3>At the station</h3><p>Ask the Station Manager or enquiry counter for wheelchair and porter assistance.</p></li></ul>
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-phone" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Sr. Citizen Helpline</h3><p className="doc-card-desc">Senior citizen helpline details of NFR</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/connect/custom/ Sr. Citizen Helpline/preview/367" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Sr. Citizen Helpline</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/connect/custom/ Sr. Citizen Helpline/preview/367" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
