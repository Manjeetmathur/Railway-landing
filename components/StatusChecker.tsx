"use client";

import Link from "next/link";
import { FormEvent, useRef, useState } from "react";

interface StatusResultRecord {
  roll_no?: string;
  name?: string;
  father_name?: string;
  category?: string;
  dob?: string;
  post?: string;
  division?: string;
  status?: string;
  updated_date?: string;
}

export interface NoticeOption {
  slug: string;
  card_title: string;
}

interface StatusCheckerProps {
  listId: string;
  captionTitle: string;
  notices?: NoticeOption[];
  showBackLink?: boolean;
}

function isValidDate(value: string): boolean {
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return false;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function formatDobInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").substring(0, 8);
  if (digits.length > 4) {
    return `${digits.substring(0, 2)}/${digits.substring(2, 4)}/${digits.substring(4, 8)}`;
  }
  if (digits.length > 2) {
    return `${digits.substring(0, 2)}/${digits.substring(2, 4)}`;
  }
  return digits;
}

function displayVal(val: string | undefined): string {
  return val !== null && val !== undefined && String(val).trim() !== ""
    ? String(val)
    : "-";
}

function isPositiveStatus(status?: string): boolean {
  const s = (status || "").toLowerCase();
  return (
    s.includes("shortlisted") ||
    s.includes("selected") ||
    s.includes("qualified") ||
    s.includes("empanelled") ||
    s.includes("passed") ||
    s.includes("provisional")
  );
}

export function StatusChecker({
  listId,
  captionTitle,
  notices,
  showBackLink = true,
}: StatusCheckerProps) {
  const [selectedNotice, setSelectedNotice] = useState(listId);
  const [roll, setRoll] = useState("");
  const [dob, setDob] = useState("");
  const [searchBy, setSearchBy] = useState("roll");
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState<{ text: string; type: "info" | "warn" | "error" } | null>(
    null
  );
  const [record, setRecord] = useState<StatusResultRecord | null>(null);

  const rollRef = useRef<HTMLInputElement>(null);
  const dobRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLTableElement>(null);

  const handleClear = () => {
    setRoll("");
    setDob("");
    setSearchBy("roll");
    setSelectedNotice(listId);
    setMsg(null);
    setRecord(null);
    rollRef.current?.focus();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setRecord(null);
    setMsg(null);

    const rollVal = roll.trim();
    const dobVal = dob.trim();

    if (!rollVal) {
      setMsg({ text: "Please enter your Roll No.", type: "error" });
      rollRef.current?.focus();
      return;
    }

    if (dobVal && !isValidDate(dobVal)) {
      setMsg({
        text: "Please enter a valid Date of Birth as DD/MM/YYYY (or leave blank to search by Roll No. only).",
        type: "error",
      });
      dobRef.current?.focus();
      return;
    }

    setSubmitting(true);
    setMsg({ text: "Checking your status...", type: "info" });

    try {
      const formData = new FormData();
      formData.append("list", selectedNotice);
      formData.append("roll", rollVal);
      if (dobVal) {
        formData.append("dob", dobVal);
      }

      const response = await fetch("/api/status.php", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        cache: "no-store",
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
        data?: StatusResultRecord;
      };

      if (data && data.success === true && data.data) {
        setRecord(data.data);
        setMsg(null);
        window.requestAnimationFrame(() => {
          resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      } else {
        setMsg({
          text: data?.message || "No result found.",
          type: "error",
        });
      }
    } catch (error) {
      setMsg({
        text:
          error instanceof Error
            ? error.message
            : "Unable to connect to the status service. Please try again.",
        type: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handlePrint = () => {
    if (!record || !tableRef.current) return;
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      setMsg({
        text: "Please allow pop-ups to print your result.",
        type: "error",
      });
      return;
    }
    printWindow.document.open();
    printWindow.document.write(`<!DOCTYPE html>
<html>
<head>
  <title>Result</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 25px; color: #222; }
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 1px solid #ccc; padding: 10px; text-align: left; }
    caption { font-size: 18px; font-weight: bold; padding: 12px; }
    @media print { body { padding: 0; } }
  </style>
</head>
<body>
  ${tableRef.current.outerHTML}
</body>
</html>`);
    printWindow.document.close();
    printWindow.onload = () => {
      printWindow.focus();
      printWindow.print();
    };
  };

  const activeCaption =
    notices?.find((n) => n.slug === selectedNotice)?.card_title || captionTitle;

  return (
    <div className="status-wrap">
      <h2 className="status-lead">Find Your Status</h2>

      <form
        className="status-form"
        data-status-form
        data-list={selectedNotice}
        data-api="../api/status.php"
        noValidate
        onSubmit={handleSubmit}
      >
        {notices && notices.length > 0 && (
          <div className="field" style={{ marginBottom: "14px" }}>
            <label htmlFor="notice-select">Notification</label>
            <select
              id="notice-select"
              value={selectedNotice}
              onChange={(e) => setSelectedNotice(e.target.value)}
            >
              <option value="all">All Published Notifications</option>
              {notices.map((n) => (
                <option key={n.slug} value={n.slug}>
                  {n.card_title}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="status-fields">
          <div className="field">
            <label htmlFor="search-by">Search By</label>
            <select
              id="search-by"
              name="search-by"
              value={searchBy}
              onChange={(e) => setSearchBy(e.target.value)}
            >
              <option value="roll">Roll No.</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="roll-no">Roll No.</label>
            <input
              ref={rollRef}
              id="roll-no"
              name="roll"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              maxLength={30}
              required
              value={roll}
              onChange={(e) => setRoll(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="dob">Date of Birth (Optional)</label>
            <input
              ref={dobRef}
              id="dob"
              name="dob"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              placeholder="DD/MM/YYYY"
              maxLength={10}
              value={dob}
              onChange={(e) => setDob(formatDobInput(e.target.value))}
            />
          </div>
        </div>
        <div className="status-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Please wait..." : "Submit"}
          </button>
          <button
            type="reset"
            className="btn btn-outline"
            data-status-clear
            onClick={(e) => {
              e.preventDefault();
              handleClear();
            }}
          >
            Clear
          </button>
        </div>
        <p
          className={`status-msg${msg ? ` status-msg-${msg.type}` : ""}`}
          data-status-msg
          role="status"
          aria-live="polite"
          hidden={!msg}
        >
          {msg?.text || ""}
        </p>
      </form>

      <div
        ref={resultRef}
        className="status-result"
        data-status-result
        hidden={!record}
      >
        <table ref={tableRef} className="data-table result-table">
          <caption>Result – {activeCaption}</caption>
          <tbody>
            <tr>
              <th scope="row">Roll No.</th>
              <td data-field="roll_no">{displayVal(record?.roll_no)}</td>
            </tr>
            <tr>
              <th scope="row">Name</th>
              <td data-field="name">{displayVal(record?.name)}</td>
            </tr>
            <tr>
              <th scope="row">Father&apos;s Name</th>
              <td data-field="father_name">{displayVal(record?.father_name)}</td>
            </tr>
            <tr>
              <th scope="row">Category</th>
              <td data-field="category">{displayVal(record?.category)}</td>
            </tr>
            <tr>
              <th scope="row">Date of Birth</th>
              <td data-field="dob">{displayVal(record?.dob)}</td>
            </tr>
            <tr>
              <th scope="row">Post</th>
              <td data-field="post">{displayVal(record?.post)}</td>
            </tr>
            <tr>
              <th scope="row">Division</th>
              <td data-field="division">{displayVal(record?.division)}</td>
            </tr>
            <tr>
              <th scope="row">Status</th>
              <td
                className={
                  isPositiveStatus(record?.status)
                    ? "status-value-success"
                    : "status-value-danger"
                }
                data-field="status"
              >
                {displayVal(record?.status)}
              </td>
            </tr>
            <tr>
              <th scope="row">Updated Date</th>
              <td data-field="updated_date">{displayVal(record?.updated_date)}</td>
            </tr>
          </tbody>
        </table>
        <div className="status-actions">
          <button
            type="button"
            className="btn btn-primary"
            data-status-print
            onClick={handlePrint}
          >
            Print
          </button>
          <button
            type="button"
            className="btn btn-outline"
            data-status-clear
            onClick={handleClear}
          >
            Clear
          </button>
        </div>
      </div>

      {showBackLink && (
        <p className="muted">
          <Link href="/ministry/results.html">&larr; Back to Results</Link>
        </p>
      )}
    </div>
  );
}
