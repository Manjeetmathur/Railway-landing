import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Results",
  description: "Recruitment results and provisional panels of Northeast Frontier Railway - CEN No. RCC-01/2019 (Level - 1) and CEN No. RCC-08/2024 (Level - 1) - with online status check.",
};

export default function ResultsPage() {
  return (
    <>
      <PageBanner
        title="Results"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Results" }]}
      />
      <div className="container page-body">
        <p className="notice-date">20 June 2019</p>
        <h1 className="notice-title">Kind Attention: Employment Notification No. CEN No. RCC - 01/2019 (Level - 1, Level - 2, Level - 3)</h1>
        <p className="notice-date">14 October 2024</p>
        <h1 className="notice-title">Kind Attention: Employment Notification No. CEN No. RCC - 08/2024 (Level - 1, Level - 2, Level - 3)</h1>
        <p>Provisional Panel of Candidates who appeared for recruitment to various Level-1 posts against both CEN No. 01/2019 & CEN No. 08/2024. Candidates shortlisted.</p>
        <h2 className="block-title">Check your status online</h2>
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-eye" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Notice No. CEN-01/2019 (Level - 1, Level - 2, Level - 3)</h3><p className="doc-card-desc">Find your status by Roll No. and Date of Birth</p></div><div className="doc-card-actions"><Link className="btn-view" href="/ministry/cen-01-2019-status.php"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>Check status<span className="sr-only">: Notice No. CEN-01/2019 (Level - 1, Level - 2, Level - 3)</span></Link><Link aria-hidden="true" className="btn-go" href="/ministry/cen-01-2019-status.php" tabIndex={-1}><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg></Link></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-eye" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Notice No. CEN-08/2024 (Level - 1, Level - 2, Level - 3)</h3><p className="doc-card-desc">Find your status by Roll No. and Date of Birth</p></div><div className="doc-card-actions"><Link className="btn-view" href="/ministry/cen-08-2024-status.php"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>Check status<span className="sr-only">: Notice No. CEN-08/2024 (Level - 1, Level - 2, Level - 3)</span></Link><Link aria-hidden="true" className="btn-go" href="/ministry/cen-08-2024-status.php" tabIndex={-1}><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg></Link></div></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
