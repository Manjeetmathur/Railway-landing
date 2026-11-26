import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Revision Of Pension",
  description: "Revision of pension for retired employees and family pensioners of Northeast Frontier Railway.",
};

export default function RevisionOfPensionPage() {
  return (
    <>
      <PageBanner
        title="Revision Of Pension"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Connect", href: "/connect/directory.html" }, { label: "Revision Of Pension" }]}
        subnavGroup="connect"
        currentPath="/connect/revision-of-pension.html"
      />
      <div className="container page-body">
        <p className="lead prose">Orders and information on the revision of pension and family pension of retired employees of Northeast Frontier Railway.</p>
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-coins" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Revision of Pension</h3><p className="doc-card-desc">Revision of pension - NFR</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/connect/custom/Revision of Pension/preview/368" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Revision of Pension</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/connect/custom/Revision of Pension/preview/368" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-users" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Pension Adalat NFR</h3><p className="doc-card-desc">Settlement of pension grievances</p></div><div className="doc-card-actions"><Link className="btn-view" href="/documents/pension-adalat.html"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>Open<span className="sr-only">: Pension Adalat NFR</span></Link><Link aria-hidden="true" className="btn-go" href="/documents/pension-adalat.html" tabIndex={-1}><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg></Link></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-globe" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Pensioners&apos; Portal</h3><p className="doc-card-desc">Department of Pension & Pensioners&apos; Welfare</p></div><div className="doc-card-actions"><a className="btn-view" href="https://pensionersportal.gov.in/" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>Open<span className="sr-only">: Pensioners&apos; Portal</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://pensionersportal.gov.in/" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-globe" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">ANUBHAV Portal</h3><p className="doc-card-desc">Share your work experience on retirement</p></div><div className="doc-card-actions"><a className="btn-view" href="https://pensionersportal.gov.in/anubhav/" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>Open<span className="sr-only">: ANUBHAV Portal</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://pensionersportal.gov.in/anubhav/" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li></ul>
        <div className="callout"><svg aria-hidden="true" className="ico"><use href="#i-alert" /></svg><p><strong>Beware of cyber frauds.</strong> Railway offices never ask pensioners for bank passwords, OTPs or fees over the phone to &quot;update&quot; or &quot;revise&quot; a pension.</p></div>
        <PageMeta />
      </div>
    </>
  );
}
