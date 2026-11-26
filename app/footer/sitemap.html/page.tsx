import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Sitemap of the Northeast Frontier Railway website.",
};

export default function SitemapPage() {
  return (
    <>
      <PageBanner
        title="Sitemap"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Useful Links", href: "/footer/related-links.html" }, { label: "Sitemap" }]}
        subnavGroup="footer"
        currentPath="/footer/sitemap.html"
      />
      <div className="container page-body">
        <div className="sitemap-grid"><section className="sitemap-col"><h2>Home</h2><ul><li><Link href="/index-2.html">Home Page</Link></li><li><Link href="/search.html">Search</Link></li></ul></section><section className="sitemap-col"><h2>Ministry</h2><ul><li><Link href="/ministry/about-us.html">About Us</Link></li><li><Link href="/ministry/our-team.html">Our Team</Link></li><li><Link href="/ministry/our-organisation.html">Our Organisation</Link></li><li><Link href="/ministry/our-performance.html">Our Performance</Link></li><li><Link href="/ministry/our-department.html">Department</Link></li><li><Link href="/ministry/our-division.html">Our Division</Link></li></ul></section><section className="sitemap-col"><h2>Offerings</h2><ul><li><Link href="/offerings/schemes-and-services.html">Schemes And Services</Link></li><li><Link href="/offerings/vacancies.html">Vacancies</Link></li><li><Link href="/offerings/tenders.html">Tenders</Link></li><li><Link href="/offerings/tenders-related.html">Tenders Related</Link></li></ul></section><section className="sitemap-col"><h2>Documents</h2><ul><li><Link href="/documents/reports.html">Reports</Link></li><li><Link href="/documents/act-and-policies.html">Act And Policies</Link></li><li><Link href="/documents/publications.html">Publications</Link></li><li><Link href="/documents/press-release.html">Press Release</Link></li><li><Link href="/documents/notification.html">Notification</Link></li><li><Link href="/documents/e-nfr-gazette.html">E-NFR Gazette</Link></li><li><Link href="/documents/pension-adalat.html">Pension Adalat NFR</Link></li><li><Link href="/documents/vigilance-portal.html">Documents (Vigilance Portal)</Link></li><li><Link href="/documents/train-accident-inquiry-reports.html">Train Accidents Inquiry Reports</Link></li></ul></section><section className="sitemap-col"><h2>Media</h2><ul><li><Link href="/media/railway-museum.html">Railway Museum Of NFR</Link></li><li><Link href="/media/photo-gallery.html">Photo Gallery</Link></li></ul></section><section className="sitemap-col"><h2>Connect</h2><ul><li><Link href="/connect/directory.html">Directory</Link></li><li><Link href="/connect/rti.html">RTI</Link></li><li><Link href="/connect/vendor-information.html">Vendor Information</Link></li><li><Link href="/connect/grievances.html">Grievances</Link></li><li><Link href="/connect/system-map.html">System Map</Link></li><li><Link href="/connect/csr.html">CSR</Link></li><li><Link href="/connect/freight-marketing.html">Freight Marketing</Link></li><li><Link href="/connect/railway-claims.html">Railway Claims</Link></li><li><Link href="/connect/sr-citizen-helpline.html">Sr. Citizen Helpline</Link></li><li><Link href="/connect/revision-of-pension.html">Revision Of Pension</Link></li><li><Link href="/connect/darjeeling-himalayan-railway.html">Darjeeling Himalayan Railway</Link></li><li><a href="https://safety.indianrail.gov.in/sims/publicInfoAccidentSelectionList" rel="noopener noreferrer" target="_blank">Public Information Regarding Train Accident<span className="sr-only newtab"> (opens in a new tab)</span></a></li><li><Link href="/connect/zrti-alipurduar.html">ZRTI Alipurduar</Link></li></ul></section><section className="sitemap-col"><h2>Results</h2><ul><li><Link href="/ministry/results.html">Results</Link></li><li><Link href="/ministry/cen-01-2019-status.php">Notice No. CEN-01/2019 (Level - 1)</Link></li><li><Link href="/ministry/cen-08-2024-status.php">Notice No. CEN-08/2024 (Level - 1)</Link></li></ul></section><section className="sitemap-col"><h2>Useful Links</h2><ul><li><Link href="/footer/related-links.html">Related Links</Link></li><li><Link href="/footer/website-policies.html">Website Policies</Link></li><li><Link href="/footer/sitemap.html">Sitemap</Link></li><li><Link href="/footer/help.html">Help</Link></li><li><Link href="/media/photo-gallery.html">Archives</Link></li></ul></section><section className="sitemap-col"><h2>User Personas</h2><ul><li><Link href="/personas/researcher.html">For Researcher</Link></li><li><Link href="/personas/media.html">For Media</Link></li></ul></section></div>
        <PageMeta />
      </div>
    </>
  );
}
