import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";
import { OurTeamTabs } from "@/components/OurTeamTabs";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Ministry of Railways leadership, Railway Board and General Managers of Northeast Frontier Railway.",
};

export default function OurTeamPage() {
  return (
    <>
      <PageBanner
        title="Our Team"
        breadcrumbs={[
          { label: "Home", href: "/index-2.html" },
          { label: "Ministry", href: "/ministry/about-us.html" },
          { label: "Our Team" },
        ]}
        subnavGroup="ministry"
        currentPath="/ministry/our-team.html"
      />
      <div className="container page-body">
        <h2 className="block-title">Ministry of Railways</h2>
        <ul className="leaders mb-lg">
          <li>
            <div className="leader">
              <div className="leader-photo">
                <img
                  src="/assets/images/minister-railways.jpg"
                  alt=""
                  width={150}
                  height={186}
                />
              </div>
              <p className="leader-name">Shri Ashwini Vaishnaw</p>
              <p className="leader-role">Hon&apos;ble Minister of Railways</p>
            </div>
          </li>
          <li>
            <div className="leader">
              <div className="leader-photo">
                <img
                  src="/assets/images/mos-railways.jpg"
                  alt=""
                  width={150}
                  height={186}
                />
              </div>
              <p className="leader-name">Shri V. Somanna</p>
              <p className="leader-role">Hon&apos;ble Minister of State for Railways</p>
            </div>
          </li>
        </ul>

        <OurTeamTabs />
        <PageMeta />
      </div>
    </>
  );
}
