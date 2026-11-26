import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";
import { CardItem, FilterableCardGrid } from "@/components/FilterableCardGrid";

export const metadata: Metadata = {
  title: "Vacancies",
  description:
    "Recruitment notices, Railway Recruitment Board and Railway Recruitment Cell links for Northeast Frontier Railway.",
};

const VACANCIES: CardItem[] = [
  {
    title: "Recruitment Notification (Sports, Scouts & Guides and Cultural)",
    description: "Open advertisement for the year 2026-27",
    href: "https://nfr.indianrailways.gov.in/offerings/vacancies/preview/374",
    icon: "#i-briefcase",
    external: true,
  },
  {
    title: "Recruitment Board Guwahati",
    description: "Railway Recruitment Board, Guwahati",
    href: "https://nfr.indianrailways.gov.in/offerings/vacancies/preview/375",
    icon: "#i-building",
    external: true,
  },
  {
    title: "Railway Recruitment Cell GHY",
    description: "Railway Recruitment Cell, Guwahati",
    href: "https://nfr.indianrailways.gov.in/offerings/vacancies/preview/376",
    icon: "#i-building",
    external: true,
  },
  {
    title: "Recruitment",
    description: "Other recruitment notices of NFR",
    href: "https://nfr.indianrailways.gov.in/offerings/vacancies/preview/377",
    icon: "#i-briefcase",
    external: true,
  },
  {
    title: "Engagement of Act Apprentices",
    description:
      "Centralised notification for one-year apprentice training over N. F. Railway",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/118",
    icon: "#i-cap",
    external: true,
  },
  {
    title: "Sports Quota 2025-26 (Part-2)",
    description: "Full notification - open advertisement",
    href: "https://nfr.indianrailways.gov.in/admin/cms/downloadCmsDoc?path=/opt/mount/zonal/nfr/uploads/Features/17812587588331771483363050-full_notification_for_the_sports_quota_open_advertisement_for_the_year_2025-26_Part-2.pdf",
    icon: "#i-doc",
    external: true,
  },
];

export default function VacanciesPage() {
  return (
    <>
      <PageBanner
        title="Vacancies"
        breadcrumbs={[
          { label: "Home", href: "/index-2.html" },
          { label: "Offerings", href: "/offerings/schemes-and-services.html" },
          { label: "Vacancies" },
        ]}
        subnavGroup="offerings"
        currentPath="/offerings/vacancies.html"
      />
      <div className="container page-body">
        <div className="callout">
          <svg className="ico" aria-hidden="true">
            <use href="#i-alert" />
          </svg>
          <div>
            <p>
              <strong>Beware of fake recruitment.</strong> Posts in the railways are
              filled only through employment notices of the Railway Recruitment Boards
              (RRBs) and Railway Recruitment Cells (RRCs), or the special notifications
              listed here. No agent or individual is authorised to arrange a railway
              job. Do not pay money to anyone who promises one, and report such offers
              to the police.
            </p>
          </div>
        </div>

        <FilterableCardGrid
          items={VACANCIES}
          searchLabel="Search vacancies"
          searchPlaceholder="Search vacancies..."
          emptyMessage="No vacancy notice matches your search."
        />
        <PageMeta />
      </div>
    </>
  );
}
