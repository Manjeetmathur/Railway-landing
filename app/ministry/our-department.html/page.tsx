import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";
import { CardItem, FilterableCardGrid } from "@/components/FilterableCardGrid";

export const metadata: Metadata = {
  title: "Department",
  description: "Departments of Northeast Frontier Railway.",
};

const DEPARTMENTS: CardItem[] = [
  {
    title: "Accounts",
    description: "Finance, budget, payments, internal audit and pension sanction",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/86",
    icon: "#i-coins",
    external: true,
  },
  {
    title: "General Admin",
    description: "General Manager's secretariat, coordination and public relations",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/42",
    icon: "#i-building",
    external: true,
  },
  {
    title: "Rajbhasha",
    description: "Progressive use of Hindi, the official language, in railway work",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/58",
    icon: "#i-book",
    external: true,
  },
  {
    title: "Operating",
    description: "Timetabling, train running and movement of passenger and freight traffic",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/67",
    icon: "#i-train",
    external: true,
  },
  {
    title: "Safety",
    description: "Safe working of trains, safety audits and accident prevention",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/85",
    icon: "#i-shield",
    external: true,
  },
  {
    title: "Personnel",
    description: "Recruitment, service matters, staff welfare and settlement dues",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/87",
    icon: "#i-users",
    external: true,
  },
  {
    title: "Signal & Telecom",
    description: "Signalling, interlocking, train protection and telecommunication",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/88",
    icon: "#i-route",
    external: true,
  },
  {
    title: "Engineering",
    description: "Track, bridges, buildings, level crossings and other civil works",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/99",
    icon: "#i-layers",
    external: true,
  },
  {
    title: "Central Hospital MLG",
    description: "Zonal referral hospital at Maligaon for staff and their families",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/100",
    icon: "#i-heart",
    external: true,
  },
  {
    title: "Electrical",
    description: "Electric traction, overhead equipment and power supply",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/92",
    icon: "#i-sparkle",
    external: true,
  },
  {
    title: "Mechanical",
    description: "Maintenance of locomotives, coaches and wagons; workshops",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/93",
    icon: "#i-package",
    external: true,
  },
  {
    title: "Commercial",
    description: "Ticketing, reservations, catering, parcels and freight marketing",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/94",
    icon: "#i-ticket",
    external: true,
  },
  {
    title: "Security",
    description: "Railway Protection Force - security of passengers and railway property",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/95",
    icon: "#i-shield",
    external: true,
  },
  {
    title: "Store",
    description: "Procurement and supply of materials through e-tendering",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/96",
    icon: "#i-clipboard",
    external: true,
  },
  {
    title: "Vigilance",
    description: "Preventive checks and handling of vigilance complaints",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/97",
    icon: "#i-eye",
    external: true,
  },
  {
    title: "Sports",
    description: "Promotion of sports and recruitment against the sports quota",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/98",
    icon: "#i-sparkle",
    external: true,
  },
];

export default function DepartmentPage() {
  return (
    <>
      <PageBanner
        title="Department"
        breadcrumbs={[
          { label: "Home", href: "/index-2.html" },
          { label: "Ministry", href: "/ministry/about-us.html" },
          { label: "Department" },
        ]}
        subnavGroup="ministry"
        currentPath="/ministry/our-department.html"
      />
      <div className="container page-body">
        <FilterableCardGrid
          items={DEPARTMENTS}
          searchLabel="Search departments"
          searchPlaceholder="Search departments..."
          emptyMessage="No department matches your search."
        />
        <PageMeta />
      </div>
    </>
  );
}
