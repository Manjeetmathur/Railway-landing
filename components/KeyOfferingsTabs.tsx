"use client";

import Link from "next/link";
import { KeyboardEvent, useRef, useState } from "react";

const PASSENGER_LINKS = [
  {
    label: "PNR Status Check",
    href: "https://indianrail.gov.in/enquiry/PNR/PnrEnquiry.jsp",
    icon: "#i-ticket",
  },
  {
    label: "Berth / Seat Reservation",
    href: "https://www.irctc.co.in/nget/train-search",
    icon: "#i-seat",
  },
  {
    label: "Train Schedule",
    href: "https://enquiry.indianrail.gov.in/mntes/",
    icon: "#i-clock",
  },
  {
    label: "Trains between Stations",
    href: "https://www.indianrail.gov.in/enquiry/StaticPages/StaticEnquiry.jsp?StaticPage=index.html",
    icon: "#i-route",
  },
  {
    label: "Spot your Train",
    href: "https://enquiry.indianrail.gov.in/mntes/",
    icon: "#i-pin",
  },
  {
    label: "Seat Availability",
    href: "https://www.indianrail.gov.in/enquiry/StaticPages/StaticEnquiry.jsp?StaticPage=index.html",
    icon: "#i-train",
  },
];

const TOURIST_LINKS = [
  {
    label: "Special Tourist Trains",
    href: "https://www.irctctourism.com/",
    icon: "#i-train",
    external: true,
  },
  {
    label: "Holiday Packages",
    href: "https://www.irctctourism.com/",
    icon: "#i-mountain",
    external: true,
  },
  {
    label: "Rail Tour Packages",
    href: "https://www.irctctourism.com/",
    icon: "#i-camera",
    external: true,
  },
  {
    label: "Darjeeling Himalayan Railway",
    href: "/connect/darjeeling-himalayan-railway.html",
    icon: "#i-map",
    external: false,
  },
];

export function KeyOfferingsTabs() {
  const [activeTab, setActiveTab] = useState<"passenger" | "tourist">("passenger");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const order: ("passenger" | "tourist")[] = ["passenger", "tourist"];
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % order.length;
    if (e.key === "ArrowLeft") nextIdx = (idx - 1 + order.length) % order.length;
    if (e.key === "Home") nextIdx = 0;
    if (e.key === "End") nextIdx = order.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      setActiveTab(order[nextIdx]);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div data-tabs>
      <div className="tabs" role="tablist" aria-label="Key offerings">
        <button
          ref={(el) => {
            tabRefs.current[0] = el;
          }}
          type="button"
          className="tab"
          role="tab"
          id="tab-passenger"
          aria-controls="panel-passenger"
          aria-selected={activeTab === "passenger"}
          tabIndex={activeTab === "passenger" ? 0 : -1}
          onClick={() => setActiveTab("passenger")}
          onKeyDown={(e) => handleKeyDown(e, 0)}
        >
          Passenger Section
        </button>
        <button
          ref={(el) => {
            tabRefs.current[1] = el;
          }}
          type="button"
          className="tab"
          role="tab"
          id="tab-tourist"
          aria-controls="panel-tourist"
          aria-selected={activeTab === "tourist"}
          tabIndex={activeTab === "tourist" ? 0 : -1}
          onClick={() => setActiveTab("tourist")}
          onKeyDown={(e) => handleKeyDown(e, 1)}
        >
          Tourists Section
        </button>
      </div>

      <div
        className="panel tab-panel"
        role="tabpanel"
        id="panel-passenger"
        aria-labelledby="tab-passenger"
        hidden={activeTab !== "passenger"}
      >
        <ul className="link-list scroll">
          {PASSENGER_LINKS.map((item) => (
            <li key={item.label}>
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                <svg className="ico lead-ico" aria-hidden="true">
                  <use href={item.icon} />
                </svg>
                {item.label}
                <svg className="ico chev" aria-hidden="true">
                  <use href="#i-chev-right" />
                </svg>
                <span className="sr-only newtab"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div
        className="panel tab-panel"
        role="tabpanel"
        id="panel-tourist"
        aria-labelledby="tab-tourist"
        hidden={activeTab !== "tourist"}
      >
        <ul className="link-list">
          {TOURIST_LINKS.map((item) => (
            <li key={item.label}>
              {item.external ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  <svg className="ico lead-ico" aria-hidden="true">
                    <use href={item.icon} />
                  </svg>
                  {item.label}
                  <svg className="ico chev" aria-hidden="true">
                    <use href="#i-chev-right" />
                  </svg>
                  <span className="sr-only newtab"> (opens in a new tab)</span>
                </a>
              ) : (
                <Link href={item.href}>
                  <svg className="ico lead-ico" aria-hidden="true">
                    <use href={item.icon} />
                  </svg>
                  {item.label}
                  <svg className="ico chev" aria-hidden="true">
                    <use href="#i-chev-right" />
                  </svg>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
