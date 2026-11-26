export interface NavSubItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  href?: string;
  subItems?: NavSubItem[];
}

export const MAIN_NAV: NavItem[] = [
  { id: "home", label: "Home", href: "/index-2.html" },
  {
    id: "ministry",
    label: "Ministry",
    subItems: [
      { label: "About Us", href: "/ministry/about-us.html" },
      { label: "Our Team", href: "/ministry/our-team.html" },
      { label: "Our Organisation", href: "/ministry/our-organisation.html" },
      { label: "Our Performance", href: "/ministry/our-performance.html" },
      { label: "Department", href: "/ministry/our-department.html" },
      { label: "Our Division", href: "/ministry/our-division.html" },
    ],
  },
  { id: "results", label: "Results", href: "/ministry/results.html" },
  {
    id: "offerings",
    label: "Offerings",
    subItems: [
      { label: "Schemes And Services", href: "/offerings/schemes-and-services.html" },
      { label: "Vacancies", href: "/offerings/vacancies.html" },
      { label: "Tenders", href: "/offerings/tenders.html" },
      { label: "Tenders Related", href: "/offerings/tenders-related.html" },
    ],
  },
  {
    id: "documents",
    label: "Documents",
    subItems: [
      { label: "Reports", href: "/documents/reports.html" },
      { label: "Act And Policies", href: "/documents/act-and-policies.html" },
      { label: "Publications", href: "/documents/publications.html" },
      { label: "Press Release", href: "/documents/press-release.html" },
      { label: "Notification", href: "/documents/notification.html" },
      { label: "E-NFR Gazette", href: "/documents/e-nfr-gazette.html" },
      { label: "Pension Adalat NFR", href: "/documents/pension-adalat.html" },
      { label: "Documents (Vigilance Portal)", href: "/documents/vigilance-portal.html" },
      {
        label: "Train Accidents Inquiry Reports",
        href: "/documents/train-accident-inquiry-reports.html",
      },
    ],
  },
  {
    id: "media",
    label: "Media",
    subItems: [
      { label: "Railway Museum Of NFR", href: "/media/railway-museum.html" },
      { label: "Photo Gallery", href: "/media/photo-gallery.html" },
    ],
  },
  {
    id: "connect",
    label: "Connect",
    subItems: [
      { label: "Directory", href: "/connect/directory.html" },
      { label: "RTI", href: "/connect/rti.html" },
      { label: "Vendor Information", href: "/connect/vendor-information.html" },
      { label: "Grievances", href: "/connect/grievances.html" },
      { label: "System Map", href: "/connect/system-map.html" },
      { label: "CSR", href: "/connect/csr.html" },
      { label: "Freight Marketing", href: "/connect/freight-marketing.html" },
      { label: "Railway Claims", href: "/connect/railway-claims.html" },
      { label: "Sr. Citizen Helpline", href: "/connect/sr-citizen-helpline.html" },
      { label: "Revision Of Pension", href: "/connect/revision-of-pension.html" },
      {
        label: "Darjeeling Himalayan Railway",
        href: "/connect/darjeeling-himalayan-railway.html",
      },
      {
        label: "Public Information Regarding Train Accident",
        href: "https://safety.indianrail.gov.in/sims/publicInfoAccidentSelectionList",
        external: true,
      },
      { label: "ZRTI Alipurduar", href: "/connect/zrti-alipurduar.html" },
    ],
  },
];

export const SUBNAV_GROUPS: Record<string, { ariaLabel: string; items: NavSubItem[] }> = {
  ministry: {
    ariaLabel: "Ministry pages",
    items: MAIN_NAV[1].subItems!,
  },
  results: {
    ariaLabel: "Results pages",
    items: [
      { label: "Results", href: "/ministry/results.html" },
      {
        label: "Notice No. CEN-01/2019 (Level - 1, Level - 2, Level - 3)",
        href: "/ministry/cen-01-2019-status.php",
      },
      {
        label: "Notice No. CEN-08/2024 (Level - 1, Level - 2, Level - 3)",
        href: "/ministry/cen-08-2024-status.php",
      },
    ],
  },
  offerings: {
    ariaLabel: "Offerings pages",
    items: MAIN_NAV[3].subItems!,
  },
  documents: {
    ariaLabel: "Documents pages",
    items: MAIN_NAV[4].subItems!,
  },
  media: {
    ariaLabel: "Media pages",
    items: MAIN_NAV[5].subItems!,
  },
  connect: {
    ariaLabel: "Connect pages",
    items: MAIN_NAV[6].subItems!,
  },
  personas: {
    ariaLabel: "User Personas pages",
    items: [
      { label: "For Researcher", href: "/personas/researcher.html" },
      { label: "For Media", href: "/personas/media.html" },
    ],
  },
  footer: {
    ariaLabel: "Useful Links pages",
    items: [
      { label: "Related Links", href: "/footer/related-links.html" },
      { label: "Website Policies", href: "/footer/website-policies.html" },
      { label: "Sitemap", href: "/footer/sitemap.html" },
      { label: "Help", href: "/footer/help.html" },
      { label: "Archives", href: "/media/photo-gallery.html" },
    ],
  },
};

const RESULTS_PATHS = new Set([
  "/ministry/results.html",
  "/ministry/cen-01-2019-status.php",
  "/ministry/cen-08-2024-status.php",
  "/ministry/cen-01-2019-status.html",
  "/ministry/cen-08-2024-status.html",
]);

export function getActiveNavSection(pathname: string): string | null {
  if (pathname === "/" || pathname === "/index.html" || pathname === "/index-2.html") {
    return "home";
  }
  if (RESULTS_PATHS.has(pathname)) {
    return "results";
  }
  if (pathname.startsWith("/ministry/")) return "ministry";
  if (pathname.startsWith("/offerings/")) return "offerings";
  if (pathname.startsWith("/documents/")) return "documents";
  if (pathname.startsWith("/media/")) return "media";
  if (pathname.startsWith("/connect/")) return "connect";
  return null;
}
