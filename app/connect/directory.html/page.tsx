import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Directory",
  description: "Helplines, headquarters address and telephone directories of Northeast Frontier Railway.",
};

export default function DirectoryPage() {
  return (
    <>
      <PageBanner
        title="Directory"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Connect", href: "/connect/directory.html" }, { label: "Directory" }]}
        subnavGroup="connect"
        currentPath="/connect/directory.html"
      />
      <div className="container page-body">
        <ul className="contact-cards"><li className="contact-card"><svg aria-hidden="true" className="ico"><use href="#i-phone" /></svg><h3>Rail Madad helpline</h3><p className="big">139</p><p>Enquiries, complaints, security and medical help during a journey.</p></li><li className="contact-card"><svg aria-hidden="true" className="ico"><use href="#i-alert" /></svg><h3>National emergency</h3><p className="big">112</p><p>Police, fire and ambulance anywhere in India.</p></li><li className="contact-card"><svg aria-hidden="true" className="ico"><use href="#i-building" /></svg><h3>Headquarters</h3><p>General Manager&apos;s Office, Northeast Frontier Railway, Maligaon, Guwahati - 781011, Assam</p></li></ul>
        <h2 className="block-title">Directories</h2>
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-phone" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Important Telephones</h3><p className="doc-card-desc">Important telephone numbers of NFR</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/connect/directory/preview/1" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Important Telephones</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/connect/directory/preview/1" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-book" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">NFR Directory</h3><p className="doc-card-desc">Telephone directory of officers</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/connect/directory/preview/361" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: NFR Directory</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/connect/directory/preview/361" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
