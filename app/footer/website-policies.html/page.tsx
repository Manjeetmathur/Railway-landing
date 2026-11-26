import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Website Policies",
  description: "Copyright, hyperlinking, privacy, terms of use, disclaimer and accessibility policies of the Northeast Frontier Railway website.",
};

export default function WebsitePoliciesPage() {
  return (
    <>
      <PageBanner
        title="Website Policies"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Useful Links", href: "/footer/related-links.html" }, { label: "Website Policies" }]}
        subnavGroup="footer"
        currentPath="/footer/website-policies.html"
      />
      <div className="container page-body">
        <div className="content-grid"><div className="prose"><h2 className="mt-0" id="copyright">Copyright policy</h2><p>Material on this website may be reproduced free of charge after obtaining permission from Northeast Frontier Railway. It must be reproduced accurately, must not be used in a misleading or derogatory way, and the source must be acknowledged. Permission does not extend to material identified as the copyright of a third party; authorisation for that must be obtained from the copyright holder.</p><h2 id="hyperlinking">Hyperlinking policy</h2><p>Links to external websites are provided for the convenience of visitors. NFR is not responsible for the contents or reliability of linked websites, does not necessarily endorse the views expressed on them, and cannot guarantee that those links will work at all times.</p><p>Anyone may link to this website without prior permission, but pages of this website may not be loaded into frames on another site; they must open in a new browser window.</p><h2 id="privacy">Privacy policy</h2><p>This website does not collect personal information such as your name, phone number or e-mail address when you browse it. Accessibility preferences you choose are stored only in your own browser. If you send us information, it is used only for the purpose for which you provided it and is not shared for commercial purposes.</p><h2 id="terms">Terms and conditions</h2><p>This website is designed and maintained for Northeast Frontier Railway, Ministry of Railways, Government of India. Every effort is made to keep its content accurate and current, but it should not be read as a statement of law or used for legal purposes. In case of doubt, users should verify information with the department concerned or the relevant official source.</p><h2 id="disclaimer">Disclaimer</h2><p>NFR will not be liable for any expense, loss or damage, direct or indirect, arising from the use of this website or of data on it. Tender, recruitment and other official notices are valid only as published in the original notification.</p><h2 id="accessibility">Accessibility statement</h2><p>The website aims to be usable by everyone, including people using assistive technologies. Pages can be navigated by keyboard, images carry text alternatives where they convey meaning, and the Accessibility Controls panel in the header lets you change text size, contrast, colour saturation and other display options. If you find a page difficult to use, please let us know through the contact details on the <Link href="/footer/help.html">Help</Link> page.</p></div><aside><div className="aside-box"><h2>On this page</h2><ul className="aside-links"><li><a href="#copyright">Copyright policy</a></li><li><a href="#hyperlinking">Hyperlinking policy</a></li><li><a href="#privacy">Privacy policy</a></li><li><a href="#terms">Terms and conditions</a></li><li><a href="#disclaimer">Disclaimer</a></li><li><a href="#accessibility">Accessibility statement</a></li></ul></div><div className="aside-box"><h2>Official document</h2><p className="mt-0"><a href="https://nfr.indianrailways.gov.in/footer/website-policies/preview/384" rel="noopener noreferrer" target="_blank">Website Policies on the NFR website<span className="sr-only newtab"> (opens in a new tab)</span></a></p></div></aside></div>
        <PageMeta />
      </div>
    </>
  );
}
