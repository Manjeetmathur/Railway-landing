import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";
import { TendersTable } from "@/components/TendersTable";

export const metadata: Metadata = {
  title: "Tenders",
  description:
    "Recent tender notices and IREPS e-procurement information of Northeast Frontier Railway.",
};

export default function TendersPage() {
  return (
    <>
      <PageBanner
        title="Tenders"
        breadcrumbs={[
          { label: "Home", href: "/index-2.html" },
          { label: "Offerings", href: "/offerings/schemes-and-services.html" },
          { label: "Tenders" },
        ]}
        subnavGroup="offerings"
        currentPath="/offerings/tenders.html"
      />
      <div className="container page-body">
        <div className="callout callout-info">
          <svg className="ico" aria-hidden="true">
            <use href="#i-info" />
          </svg>
          <p>
            This page lists a snapshot of recent tender notices. Railway tenders are bid
            electronically on the{" "}
            <a
              href="https://www.ireps.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Indian Railways E-Procurement System (IREPS)
              <span className="sr-only newtab"> (opens in a new tab)</span>
            </a>
            ; for the complete, current list see the{" "}
            <a
              href="https://nfr.indianrailways.gov.in/offerings/tenders"
              target="_blank"
              rel="noopener noreferrer"
            >
              live tender page
              <span className="sr-only newtab"> (opens in a new tab)</span>
            </a>
            .
          </p>
        </div>

        <TendersTable />
        <PageMeta />
      </div>
    </>
  );
}
