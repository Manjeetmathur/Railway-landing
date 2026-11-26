import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Pension Adalat NFR",
  description: "Pension Adalat notices of Northeast Frontier Railway for retired employees and family pensioners.",
};

export default function PensionAdalatNfrPage() {
  return (
    <>
      <PageBanner
        title="Pension Adalat NFR"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Documents", href: "/documents/reports.html" }, { label: "Pension Adalat NFR" }]}
        subnavGroup="documents"
        currentPath="/documents/pension-adalat.html"
      />
      <div className="container page-body">
        <p className="lead prose">Pension Adalats are held periodically so that grievances of retired railway employees and family pensioners can be heard and, wherever possible, settled on the spot. Notices give the date, venue and the last date for sending a grievance.</p>
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-coins" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Pension Adalat NFR</h3><p className="doc-card-desc">Notice of the Pension Adalat</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/documents/custom/PENSION ADALAT NFR/preview/380" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Pension Adalat NFR</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/documents/custom/PENSION ADALAT NFR/preview/380" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-doc" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Revision of Pension</h3><p className="doc-card-desc">Orders and information on pension revision</p></div><div className="doc-card-actions"><Link className="btn-view" href="/connect/revision-of-pension.html"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>Open<span className="sr-only">: Revision of Pension</span></Link><Link aria-hidden="true" className="btn-go" href="/connect/revision-of-pension.html" tabIndex={-1}><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg></Link></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-globe" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Pensioners&apos; Portal</h3><p className="doc-card-desc">Department of Pension & Pensioners&apos; Welfare</p></div><div className="doc-card-actions"><a className="btn-view" href="https://pensionersportal.gov.in/" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>Open<span className="sr-only">: Pensioners&apos; Portal</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://pensionersportal.gov.in/" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
