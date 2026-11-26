import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Train Accidents Inquiry Reports",
  description: "Inquiry reports on train accidents over Northeast Frontier Railway and public information on train accidents.",
};

export default function TrainAccidentsInquiryReportsPage() {
  return (
    <>
      <PageBanner
        title="Train Accidents Inquiry Reports"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Documents", href: "/documents/reports.html" }, { label: "Train Accidents Inquiry Reports" }]}
        subnavGroup="documents"
        currentPath="/documents/train-accident-inquiry-reports.html"
      />
      <div className="container page-body">
        <p className="lead prose">Inquiry reports on train accidents over Northeast Frontier Railway, and public information on accidents published through the Indian Railways safety information system.</p>
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-doc" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Train Accidents Inquiry Reports</h3><p className="doc-card-desc">Reports published by NFR</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/trainEnquiryReports" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Train Accidents Inquiry Reports</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/trainEnquiryReports" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-info" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Public Information Regarding Train Accident</h3><p className="doc-card-desc">Accident information for the public</p></div><div className="doc-card-actions"><a className="btn-view" href="https://safety.indianrail.gov.in/sims/publicInfoAccidentSelectionList" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>Open<span className="sr-only">: Public Information Regarding Train Accident</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://safety.indianrail.gov.in/sims/publicInfoAccidentSelectionList" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
