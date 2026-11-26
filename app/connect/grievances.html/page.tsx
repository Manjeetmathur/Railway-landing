import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Grievances",
  description: "How to register a complaint or grievance with Northeast Frontier Railway - Rail Madad 139, CPGRAMS, pension and vigilance complaints.",
};

export default function GrievancesPage() {
  return (
    <>
      <PageBanner
        title="Grievances"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Connect", href: "/connect/directory.html" }, { label: "Grievances" }]}
        subnavGroup="connect"
        currentPath="/connect/grievances.html"
      />
      <div className="container page-body">
        <p className="lead prose">Choose the channel that fits your complaint. Every complaint gets a reference number that you can use to follow it up.</p>
        <ul className="contact-cards"><li className="contact-card"><svg aria-hidden="true" className="ico"><use href="#i-phone" /></svg><h3>During a journey</h3><p className="big">139</p><p>Call or SMS Rail Madad, or use the <a href="https://railmadad.indianrailways.gov.in/madad/final/home.jsp" rel="noopener noreferrer" target="_blank">Rail Madad portal<span className="sr-only newtab"> (opens in a new tab)</span></a>.</p></li><li className="contact-card"><svg aria-hidden="true" className="ico"><use href="#i-globe" /></svg><h3>Public grievances</h3><p>Lodge and track a grievance on <a href="https://pgportal.gov.in/" rel="noopener noreferrer" target="_blank">CPGRAMS<span className="sr-only newtab"> (opens in a new tab)</span></a>, the Government of India grievance portal.</p></li><li className="contact-card"><svg aria-hidden="true" className="ico"><use href="#i-coins" /></svg><h3>Pensioners</h3><p>Use the <a href="https://pensionersportal.gov.in/" rel="noopener noreferrer" target="_blank">Pensioners&apos; Portal<span className="sr-only newtab"> (opens in a new tab)</span></a> or raise the matter at a <Link href="/documents/pension-adalat.html">Pension Adalat</Link>.</p></li><li className="contact-card"><svg aria-hidden="true" className="ico"><use href="#i-shield" /></svg><h3>Corruption</h3><p>Report to NFR Vigilance or the <a href="https://portal.cvc.gov.in/" rel="noopener noreferrer" target="_blank">Central Vigilance Commission<span className="sr-only newtab"> (opens in a new tab)</span></a>.</p></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
