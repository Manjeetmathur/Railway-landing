import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Documents (Vigilance Portal)",
  description: "Vigilance documents of Northeast Frontier Railway and how to lodge a vigilance complaint.",
};

export default function DocumentsVigilancePortalPage() {
  return (
    <>
      <PageBanner
        title="Documents (Vigilance Portal)"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Documents", href: "/documents/reports.html" }, { label: "Documents (Vigilance Portal)" }]}
        subnavGroup="documents"
        currentPath="/documents/vigilance-portal.html"
      />
      <div className="container page-body">
        <p className="lead prose">The Vigilance department works to prevent and detect corruption in railway working. Documents released by the department are listed below. Complaints about corruption can be sent to the Chief Vigilance Officer, NFR, or lodged online with the Central Vigilance Commission.</p>
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-eye" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Documents (Vigilance Portal)</h3><p className="doc-card-desc">Documents released by NFR Vigilance</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/documents/custom/Documents (Vigilance Portal)/preview/392" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Documents (Vigilance Portal)</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/documents/custom/Documents (Vigilance Portal)/preview/392" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-building" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Vigilance Department</h3><p className="doc-card-desc">About the department</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/ministry/our-department/preview/97" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Vigilance Department</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/ministry/our-department/preview/97" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-shield" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">CVC Complaint Portal</h3><p className="doc-card-desc">Lodge a complaint with the Central Vigilance Commission</p></div><div className="doc-card-actions"><a className="btn-view" href="https://portal.cvc.gov.in/" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>Open<span className="sr-only">: CVC Complaint Portal</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://portal.cvc.gov.in/" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
