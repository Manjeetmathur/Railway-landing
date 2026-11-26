import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Help",
  description: "Help with using the Northeast Frontier Railway website - navigation, accessibility options, documents and contact.",
};

export default function HelpPage() {
  return (
    <>
      <PageBanner
        title="Help"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Useful Links", href: "/footer/related-links.html" }, { label: "Help" }]}
        subnavGroup="footer"
        currentPath="/footer/help.html"
      />
      <div className="container page-body">
        <div className="prose"><h2 className="mt-0">Finding information</h2><ul><li>Use the main menu - Ministry, Offerings, Documents, Media and Connect - to browse sections. Each section page lists its other pages in the blue bar under the title.</li><li>Type a word in the <strong>Keyword Search</strong> box at the top of any page to search the whole website.</li><li>The <Link href="/footer/sitemap.html">Sitemap</Link> lists every page on one screen.</li></ul><h2>Accessibility options</h2><p>Select the accessibility icon at the top right of any page to open the Accessibility Controls. You can make text larger or smaller, switch to dark contrast, invert colours, reduce colour saturation, highlight links, hide images or enlarge the mouse cursor. Your choices are remembered on your device until you select <strong>Reset all</strong>.</p><p>All pages can be used with a keyboard: press <kbd>Tab</kbd> to move between links and buttons, <kbd>Enter</kbd> to open them, and <kbd>Esc</kbd> to close open menus. The &quot;Skip to main content&quot; link at the top of each page jumps past the menu.</p><h2>Viewing documents</h2><p>Most documents are in PDF format. They open in modern web browsers; if yours does not display them, install a free PDF reader.</p><h2>Need more help?</h2><p>For help during a train journey, call <strong>139</strong>. For other questions, see the <Link href="/connect/directory.html">Directory</Link> or the <Link href="/connect/grievances.html">Grievances</Link> page.</p></div>
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-info" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Help</h3><p className="doc-card-desc">Help page on the NFR website</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/footer/help/preview/388" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Help</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/footer/help/preview/388" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
