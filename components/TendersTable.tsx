"use client";

import { useMemo, useState } from "react";

interface TenderRow {
  divisionAttr: string;
  division: string;
  department: string;
  refNo: string;
  refNoNowrap?: boolean;
  openingDate: string;
  work: string;
  href: string;
}

const TENDER_ROWS: TenderRow[] = [
  {
    divisionAttr: "Tinsukia",
    division: "Tinsukia",
    department: "Medical",
    refNo: "EOI/CMS/TSK/02 OF 2025-26",
    refNoNowrap: true,
    openingDate: "—",
    work: "Expression of Interest (EOI) for empanelment of hospitals.",
    href: "https://nfr.indianrailways.gov.in/offerings/tenders",
  },
  {
    divisionAttr: "Katihar",
    division: "Katihar",
    department: "Commercial",
    refNo: "C/4/1/MISC/KIR/STBA/TENDER/NSG-6/25-12 dt. 16/12/2025",
    openingDate: "—",
    work: "Engagement of Station Ticket Booking Agents (STBA) at Salmari (SRI), Sonaili (SI), Teznarayanpur (TNPR), Maniyan (MIYN), Siliguri Town (SGUT), Tinmile Hat (TMH), Rangapani (RNI), Raninagar Jalpaiguri (RQJ), Magurjan (MXJ), Chatterhat (CAT), Dhumdangi (DMZ), Hatwar (HWR) and Gaisal (GIL) - NSG-6 category stations - for three years over Katihar Division.",
    href: "https://nfr.indianrailways.gov.in/offerings/tenders",
  },
  {
    divisionAttr: "Katihar",
    division: "Katihar",
    department: "Commercial",
    refNo: "C/4/1/MISC/KIR/STBA/TENDER/NSG-5/25-12 dt. 16/12/2025",
    openingDate: "—",
    work: "Engagement of Station Ticket Booking Agents (STBA) at Forbesganj (FBG), Jalpaiguri (JPG), Kaliyaganj (KAJ), Buniadpur (BNDP), Haldibari (HDB) and Kumedpur Junction (KDPR) - NSG-5 category stations - for three years over Katihar Division.",
    href: "https://nfr.indianrailways.gov.in/offerings/tenders",
  },
  {
    divisionAttr: "Alipurduar",
    division: "Alipurduar",
    department: "Commercial",
    refNo: "C/470/AP/OSOP/2026-PART-IV",
    refNoNowrap: true,
    openingDate: "—",
    work: "One Station One Product scheme - showcasing and selling indigenous / local products at 36 stations over Alipurduar Division.",
    href: "https://nfr.indianrailways.gov.in/offerings/tenders",
  },
  {
    divisionAttr: "Tinsukia",
    division: "Tinsukia",
    department: "Medical",
    refNo: "EOI/CMS/TSK/03 OF 2025-26",
    refNoNowrap: true,
    openingDate: "—",
    work: "Expression of Interest (EOI) for empanelment of haemodialysis centres / hospitals.",
    href: "https://nfr.indianrailways.gov.in/offerings/tenders",
  },
  {
    divisionAttr: "Alipurduar",
    division: "Alipurduar",
    department: "Commercial",
    refNo: "C/555/ATVM/AP/PT. III",
    refNoNowrap: true,
    openingDate: "—",
    work: "Engagement of ATVM facilitators for issuing unreserved tickets through Automatic Ticket Vending Machines at various stations over Alipurduar Division for two years.",
    href: "https://nfr.indianrailways.gov.in/offerings/tenders",
  },
  {
    divisionAttr: "Not specified",
    division: "—",
    department: "Commercial",
    refNo: "C/STBA/TENDER/01/2026",
    refNoNowrap: true,
    openingDate: "—",
    work: "Station Ticket Booking Agents (STBA) at eight NSG-6 and NSG-5 category stations: Bhalukmara (BLMR), Lilabari (LBI), Bordoloni (BDLN), Laimekuri (LMY), Simenchapori (SMCP), Dikom (DKM), Gogamukh (GOM) and Telem (TQM).",
    href: "https://nfr.indianrailways.gov.in/offerings/tenders",
  },
  {
    divisionAttr: "Rangiya",
    division: "Rangiya",
    department: "Commercial",
    refNo: "C/407/RNY/HALT/TKTB",
    refNoNowrap: true,
    openingDate: "—",
    work: "Award of halt contract to sell tickets at Thakurbari (TKTB) halt station over Rangiya Division on commission basis for five years.",
    href: "https://nfr.indianrailways.gov.in/offerings/tenders",
  },
  {
    divisionAttr: "Tinsukia",
    division: "Tinsukia",
    department: "Commercial",
    refNo: "C/HALT/TENDER/TSK/01/2026",
    refNoNowrap: true,
    openingDate: "—",
    work: "Applications for appointment of halt contractors at six locations over Tinsukia Division: Mohkhuti (MHKT), Maoband (MOBD), Rangalitting (RNGG), Badulipar (BLPR), Khumtai (KUTI) and Chakiting (CFG) halt stations.",
    href: "https://nfr.indianrailways.gov.in/offerings/tenders",
  },
  {
    divisionAttr: "Rangiya",
    division: "Rangiya",
    department: "Commercial",
    refNo: "C/460/RNY/STBA/NSG-5",
    refNoNowrap: true,
    openingDate: "—",
    work: "Appointment of Station Ticket Booking Agents at four NSG-5 category stations for three years over Rangiya Division.",
    href: "https://nfr.indianrailways.gov.in/offerings/tenders",
  },
];

export function TendersTable() {
  const [keyword, setKeyword] = useState("");
  const [division, setDivision] = useState("");
  const [department, setDepartment] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);

  const divisions = useMemo(
    () => Array.from(new Set(TENDER_ROWS.map((r) => r.divisionAttr))).sort(),
    []
  );
  const departments = useMemo(
    () => Array.from(new Set(TENDER_ROWS.map((r) => r.department))).sort(),
    []
  );

  const matches = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return TENDER_ROWS.filter((r) => {
      const divOk = !division || r.divisionAttr === division;
      const deptOk = !department || r.department === department;
      const text = `${r.division} ${r.department} ${r.refNo} ${r.openingDate} ${r.work} View`.toLowerCase();
      const kwOk = !q || text.includes(q);
      return divOk && deptOk && kwOk;
    });
  }, [keyword, division, department]);

  const totalPages = Math.max(1, Math.ceil(matches.length / pageSize));
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const slice = matches.slice((safePage - 1) * pageSize, safePage * pageSize);
  const from = matches.length ? (safePage - 1) * pageSize + 1 : 0;
  const to = Math.min(safePage * pageSize, matches.length);

  return (
    <>
      <form
        className="filters"
        data-tender-filters
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="field">
          <label htmlFor="f-keyword">Search</label>
          <input
            id="f-keyword"
            type="search"
            placeholder="Reference no., station, work..."
            value={keyword}
            onChange={(e) => {
              setKeyword(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <div className="field">
          <label htmlFor="f-division">Division</label>
          <select
            id="f-division"
            value={division}
            onChange={(e) => {
              setDivision(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All divisions</option>
            {divisions.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-department">Department</label>
          <select
            id="f-department"
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All departments</option>
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <button
            type="button"
            className="btn btn-outline"
            data-tender-reset
            onClick={() => {
              setKeyword("");
              setDivision("");
              setDepartment("");
              setPage(1);
            }}
          >
            Reset
          </button>
        </div>
      </form>

      <div className="table-wrap" data-tenders>
        <table className="data-table wide">
          <caption className="sr-only">Tender notices</caption>
          <thead>
            <tr>
              <th scope="col">Division</th>
              <th scope="col">Department</th>
              <th scope="col">Tender reference no.</th>
              <th scope="col">Opening date</th>
              <th scope="col">Name of work</th>
              <th scope="col">Notice</th>
            </tr>
          </thead>
          <tbody>
            {slice.map((row) => (
              <tr
                key={row.refNo}
                data-division={row.divisionAttr}
                data-department={row.department}
              >
                <td>{row.division}</td>
                <td>{row.department}</td>
                <td className={row.refNoNowrap ? "nowrap" : undefined}>
                  {row.refNo}
                </td>
                <td>{row.openingDate}</td>
                <td>{row.work}</td>
                <td>
                  <a
                    className="btn-view"
                    href={row.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View
                    <span className="sr-only newtab"> (opens in a new tab)</span>
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="empty-state" data-tender-empty hidden={matches.length !== 0}>
        <svg className="ico" aria-hidden="true">
          <use href="#i-search" />
        </svg>
        <p>No tender matches the selected filters.</p>
      </div>

      <div className="pager">
        <span data-tender-info aria-live="polite">
          Showing {from}-{to} of {matches.length} records
        </span>
        <label>
          Per page{" "}
          <select
            id="f-size"
            value={pageSize}
            onChange={(e) => {
              setPageSize(parseInt(e.target.value, 10) || 10);
              setPage(1);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
          </select>
        </label>
        <div className="pager-btns" data-tender-pages>
          <button
            type="button"
            aria-label="Previous page"
            disabled={safePage === 1}
            onClick={() => setPage(safePage - 1)}
          >
            ←
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              aria-label={`Page ${p}`}
              aria-current={p === safePage ? "true" : undefined}
              onClick={() => setPage(p)}
            >
              {p}
            </button>
          ))}
          <button
            type="button"
            aria-label="Next page"
            disabled={safePage === totalPages}
            onClick={() => setPage(safePage + 1)}
          >
            →
          </button>
        </div>
      </div>
    </>
  );
}
