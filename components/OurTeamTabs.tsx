"use client";

import { KeyboardEvent, useRef, useState } from "react";
import { DocCard, CardItem } from "@/components/FilterableCardGrid";

const BOARD_CARDS: CardItem[] = [
  {
    title: "Board Members",
    description: "Chairman and Members of the Railway Board",
    href: "https://nfr.indianrailways.gov.in/ministry/our-team",
    icon: "#i-users",
    external: true,
  },
  {
    title: "List of General Managers",
    description: "General Managers of Northeast Frontier Railway",
    href: "https://nfr.indianrailways.gov.in/ministry/our-team",
    icon: "#i-user",
    external: true,
  },
  {
    title: "Organisation Structure",
    description: "How the zonal administration is organised",
    href: "https://nfr.indianrailways.gov.in/ministry/our-team",
    icon: "#i-org",
    external: true,
  },
];

type TabKey = "mr" | "mosr" | "board";

export function OurTeamTabs() {
  const [active, setActive] = useState<TabKey>("mr");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const order: TabKey[] = ["mr", "mosr", "board"];
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % order.length;
    if (e.key === "ArrowLeft") nextIdx = (idx - 1 + order.length) % order.length;
    if (e.key === "Home") nextIdx = 0;
    if (e.key === "End") nextIdx = order.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      setActive(order[nextIdx]);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div data-tabs>
      <div className="tabs" role="tablist" aria-label="Team information">
        <button
          ref={(el) => {
            tabRefs.current[0] = el;
          }}
          type="button"
          className="tab"
          role="tab"
          id="t-mr"
          aria-controls="p-mr"
          aria-selected={active === "mr"}
          tabIndex={active === "mr" ? 0 : -1}
          onClick={() => setActive("mr")}
          onKeyDown={(e) => handleKeyDown(e, 0)}
        >
          MR Secretariat
        </button>
        <button
          ref={(el) => {
            tabRefs.current[1] = el;
          }}
          type="button"
          className="tab"
          role="tab"
          id="t-mosr"
          aria-controls="p-mosr"
          aria-selected={active === "mosr"}
          tabIndex={active === "mosr" ? 0 : -1}
          onClick={() => setActive("mosr")}
          onKeyDown={(e) => handleKeyDown(e, 1)}
        >
          MoSR Secretariat
        </button>
        <button
          ref={(el) => {
            tabRefs.current[2] = el;
          }}
          type="button"
          className="tab"
          role="tab"
          id="t-board"
          aria-controls="p-board"
          aria-selected={active === "board"}
          tabIndex={active === "board" ? 0 : -1}
          onClick={() => setActive("board")}
          onKeyDown={(e) => handleKeyDown(e, 2)}
        >
          Board &amp; GMs
        </button>
      </div>

      <div
        className="tab-panel"
        role="tabpanel"
        id="p-mr"
        aria-labelledby="t-mr"
        hidden={active !== "mr"}
      >
        <div className="table-wrap">
          <table className="data-table wide">
            <thead>
              <tr>
                <th scope="col">Name and designation</th>
                <th scope="col">Contact</th>
                <th scope="col">Address</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Shri Ashwini Vaishnaw</strong>
                  <br />
                  Hon&apos;ble Minister of Railways
                </td>
                <td>
                  44740 (Rail Bhawan), 44750 (Parliament House) - Rly. Tel.
                  <br />
                  23386645 (Rail Bhawan), 23017061 (Parliament House) - Office
                  <br />
                  Fax: 23387333
                  <br />
                  <a href="mailto:officeofmr@gov.in">officeofmr@gov.in</a>,{" "}
                  <a href="mailto:appt.mr@gov.in">appt.mr@gov.in</a> (appointments /
                  invitations)
                </td>
                <td>Room No. 341, Rail Bhawan, New Delhi</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div
        className="tab-panel"
        role="tabpanel"
        id="p-mosr"
        aria-labelledby="t-mosr"
        hidden={active !== "mosr"}
      >
        <div className="table-wrap">
          <table className="data-table wide">
            <thead>
              <tr>
                <th scope="col">Name and designation</th>
                <th scope="col">Contact</th>
                <th scope="col">Address</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Shri V. Somanna</strong>
                  <br />
                  Hon&apos;ble Minister of State for Railways
                </td>
                <td>
                  44765, 43181 - Rly. Tel.
                  <br />
                  23388190, 23382490 - Office
                  <br />
                  <a href="mailto:office.mosrs@gov.in">office.mosrs@gov.in</a>
                </td>
                <td>Room No. 245, Rail Bhawan, New Delhi</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div
        className="tab-panel"
        role="tabpanel"
        id="p-board"
        aria-labelledby="t-board"
        hidden={active !== "board"}
      >
        <ul className="card-grid cols-3">
          {BOARD_CARDS.map((card) => (
            <DocCard key={card.title} item={card} />
          ))}
        </ul>
      </div>
    </div>
  );
}
