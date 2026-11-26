"use client";

import { useState } from "react";

const WHATS_NEW_ITEMS = [
  {
    label: "Attention Railway Pensioners: Beware of Cyber Frauds",
    href: "https://nfr.indianrailways.gov.in/view_section.jsp?lang=0&id=0,6,592,593",
  },
  {
    label: "Link for ANUBHAV Portal",
    href: "https://pensionersportal.gov.in/anubhav/",
  },
  {
    label:
      "Recruitment against Sports, Cultural, Scouts & Guides Quota (Open Advertisement) for the year 2026-27",
    href: "https://nfr.indianrailways.gov.in/offerings/vacancies/preview/374",
  },
  {
    label:
      "Centralized Notification for Engagement of Act Apprentices for 01 year Training over N. F. Railway",
    href: "https://nfr.indianrailways.gov.in/ministry/our-department/preview/118",
  },
  {
    label:
      "Notification for recruitment against Sports Quota through open advertisement for the year 2025-26 (Part-2)",
    href: "https://nfr.indianrailways.gov.in/admin/cms/downloadCmsDoc?path=/opt/mount/zonal/nfr/uploads/Features/17812587588331771483363050-full_notification_for_the_sports_quota_open_advertisement_for_the_year_2025-26_Part-2.pdf",
  },
  {
    label: "One Station One Product",
    href: "https://nfr.indianrailways.gov.in/admin/cms/downloadCmsDoc?path=/opt/mount/zonal/nfr/uploads/Features/17791758507311653052892213-osp.pdf",
  },
  {
    label: "70th Anniversary of Adoption of the Constitution of India",
    href: "https://nfr.indianrailways.gov.in/admin/cms/downloadCmsDoc?path=/opt/mount/zonal/nfr/uploads/Features/17791747648781575007237172-NFR.pdf",
  },
];

export function WhatsNewTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={`whats-new${paused ? " is-paused" : ""}`} data-ticker>
      <div className="ticker">
        <ul className="ticker-list">
          {WHATS_NEW_ITEMS.map((item) => (
            <li key={item.label}>
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {item.label}
                <svg className="ico" aria-hidden="true">
                  <use href="#i-chev-right" />
                </svg>
                <span className="sr-only newtab"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          {WHATS_NEW_ITEMS.map((item) => (
            <li key={`clone-${item.label}`} className="is-clone" aria-hidden="true">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
              >
                {item.label}
                <svg className="ico" aria-hidden="true">
                  <use href="#i-chev-right" />
                </svg>
                <span className="sr-only newtab"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        className="ticker-toggle"
        aria-label={paused ? "Resume scrolling" : "Pause scrolling"}
        onClick={() => setPaused((p) => !p)}
      >
        <svg className="ico" aria-hidden="true">
          <use href={paused ? "#i-play" : "#i-pause"} />
        </svg>
      </button>
    </div>
  );
}
