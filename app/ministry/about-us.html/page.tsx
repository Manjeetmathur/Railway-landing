import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "About Us",
  description: "About Northeast Frontier Railway - formation, headquarters, divisions, services and the Customer Commitment Charter.",
};

export default function AboutUsPage() {
  return (
    <>
      <PageBanner
        title="About Us"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Ministry", href: "/ministry/about-us.html" }, { label: "About Us" }]}
        subnavGroup="ministry"
        currentPath="/ministry/about-us.html"
      />
      <div className="container page-body">
        <div className="content-grid"><div className="prose"><p className="lead">Northeast Frontier Railway (NFR) is one of the zonal railways of Indian Railways. It was formed on 15 January 1958 to give the north-eastern region a railway administration of its own, with its headquarters at Maligaon in Guwahati, Assam.</p><p>The zone&apos;s network runs from the plains of north Bihar and north Bengal through the Brahmaputra and Barak valleys to the hill states of the north-east. Besides running passenger and freight trains, NFR is building the new lines that are bringing the region&apos;s state capitals onto the national rail map, and it looks after the Darjeeling Himalayan Railway, a UNESCO World Heritage Site.</p><h2>At a glance</h2><ul className="fact-grid"><li className="fact"><b>15 January 1958</b><span>Zone formed</span></li><li className="fact"><b>Maligaon, Guwahati</b><span>Zonal headquarters</span></li><li className="fact"><b>5 divisions</b><span>Katihar, Alipurduar, Rangiya, Lumding and Tinsukia</span></li><li className="fact"><b>1999</b><span>Darjeeling Himalayan Railway inscribed as a World Heritage Site</span></li></ul><h2>What we do</h2><ul><li>Run long-distance, intercity and local passenger services across the region.</li><li>Move freight - including petroleum products, food grains, fertilisers and construction material - into and out of the north-east.</li><li>Plan and build new lines, doubling, gauge conversion and electrification projects through the NFR Construction Organisation.</li><li>Maintain stations, track, bridges, signalling and rolling stock, along with the hospitals, schools and training institutes that support railway staff.</li></ul><h2>Customer Commitment Charter</h2><p>The charter sets out the standards of service that passengers and customers can expect from NFR and explains how to seek redress when those standards are not met.</p><p><a href="https://nfr.indianrailways.gov.in/nfr-view/HQ/Head Quarter/1497589605750-cc (2).pdf" rel="noopener noreferrer" target="_blank">Customer Commitment Charter (PDF)<span className="sr-only newtab"> (opens in a new tab)</span></a></p></div><aside><div className="aside-box"><h2>Headquarters</h2><p className="mt-0">General Manager&apos;s Office<br />Northeast Frontier Railway<br />Maligaon, Guwahati - 781011<br />Assam, India</p><p className="muted">For help during a journey, dial <strong>139</strong>.</p></div><div className="aside-box"><h2>In this section</h2><ul className="aside-links"><li><Link href="/ministry/our-team.html">Our Team <svg aria-hidden="true" className="ico ico-sm"><use href="#i-chev-right" /></svg></Link></li><li><Link href="/ministry/our-organisation.html">Our Organisation <svg aria-hidden="true" className="ico ico-sm"><use href="#i-chev-right" /></svg></Link></li><li><Link href="/ministry/our-performance.html">Our Performance <svg aria-hidden="true" className="ico ico-sm"><use href="#i-chev-right" /></svg></Link></li><li><Link href="/ministry/our-department.html">Departments <svg aria-hidden="true" className="ico ico-sm"><use href="#i-chev-right" /></svg></Link></li><li><Link href="/ministry/our-division.html">Divisions <svg aria-hidden="true" className="ico ico-sm"><use href="#i-chev-right" /></svg></Link></li></ul></div></aside></div>
        <PageMeta />
      </div>
    </>
  );
}
