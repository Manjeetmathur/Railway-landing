"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import type { CandidateResult, RecruitmentNotice } from "@/lib/db";

const SESSION_KEY = "nfr-admin-auth";

function AdminLogin({ onSuccess }: { onSuccess: () => void }) {
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw }),
      });
      const json = (await res.json()) as { ok: boolean; message?: string };
      if (json.ok) {
        sessionStorage.setItem(SESSION_KEY, "1");
        onSuccess();
      } else {
        setError(json.message || "Incorrect password.");
        setPw("");
        inputRef.current?.focus();
      }
    } catch {
      setError("Could not reach server. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: 400,
        margin: "80px auto",
        padding: "40px 32px",
        background: "var(--clr-surface, #f5f7fa)",
        border: "1px solid var(--clr-border, #dde3ee)",
        borderRadius: 12,
        boxShadow: "0 4px 24px rgba(0,0,0,.08)",
      }}
    >
      <h2 style={{ marginTop: 0, marginBottom: 8, fontSize: "1.25rem", color: "var(--clr-navy, #1e3578)" }}>
        Admin Login
      </h2>
      <p style={{ marginTop: 0, marginBottom: 24, color: "var(--clr-muted, #6b7280)", fontSize: ".9rem" }}>
        Enter the admin password to access the Results Portal.
      </p>
      <form onSubmit={(e) => void handleSubmit(e)}>
        <div className="field" style={{ marginBottom: 16 }}>
          <label htmlFor="admin-pw">Password</label>
          <input
            id="admin-pw"
            ref={inputRef}
            type="password"
            autoComplete="current-password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            required
            style={{ width: "100%" }}
          />
        </div>
        {error && (
          <p
            role="alert"
            style={{ color: "var(--clr-danger, #c0392b)", marginBottom: 12, fontSize: ".9rem" }}
          >
            {error}
          </p>
        )}
        <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: "100%" }}>
          {loading ? "Verifying…" : "Sign In"}
        </button>
      </form>
    </div>
  );
}

function todayDdMmYyyy(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

export function AdminDashboard() {
  const [authed, setAuthed] = useState<boolean | null>(null); // null = checking

  useEffect(() => {
    setAuthed(sessionStorage.getItem(SESSION_KEY) === "1");
  }, []);

  if (authed === null) {
    return <p className="muted" style={{ padding: "40px 0" }}>Loading…</p>;
  }

  if (!authed) {
    return <AdminLogin onSuccess={() => setAuthed(true)} />;
  }

  return <AdminDashboardInner />;
}

function AdminDashboardInner() {
  const [tab, setTab] = useState<"results" | "notices">("results");
  const [notices, setNotices] = useState<RecruitmentNotice[]>([]);
  const [results, setResults] = useState<CandidateResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{
    text: string;
    type: "info" | "error";
  } | null>(null);

  // Filter state
  const [filterNotice, setFilterNotice] = useState("all");
  const [filterQuery, setFilterQuery] = useState("");

  // Result form state
  const [editingResultId, setEditingResultId] = useState<number | undefined>();
  const [rNoticeSlug, setRNoticeSlug] = useState("");
  const [rRollNo, setRRollNo] = useState("");
  const [rName, setRName] = useState("");
  const [rFatherName, setRFatherName] = useState("");
  const [rCategory, setRCategory] = useState("UR");
  const [rDob, setRDob] = useState("");
  const [rPost, setRPost] = useState("");
  const [rDivision, setRDivision] = useState("Lumding");
  const [rStatus, setRStatus] = useState("Shortlisted for Document Verification");
  const [rUpdatedDate, setRUpdatedDate] = useState("");
  const [savingResult, setSavingResult] = useState(false);

  // Bulk import state
  const [showBulk, setShowBulk] = useState(false);
  const [bulkText, setBulkText] = useState("");

  // Notice form state
  const [editingNoticeId, setEditingNoticeId] = useState<number | undefined>();
  const [nSlug, setNSlug] = useState("");
  const [nDate, setNDate] = useState("");
  const [nHeadline, setNHeadline] = useState("");
  const [nCardTitle, setNCardTitle] = useState("");
  const [nCardDesc, setNCardDesc] = useState(
    "Find your status by Roll No. and Date of Birth"
  );
  const [nSummary, setNSummary] = useState("");
  const [nSortOrder, setNSortOrder] = useState("10");
  const [nPublished, setNPublished] = useState(true);
  const [savingNotice, setSavingNotice] = useState(false);

  const fetchDashboardData = useCallback(async () => {
    const [nRes, rRes] = await Promise.all([
      fetch("/api/admin/notices", { cache: "no-store" }),
      fetch(
        `/api/admin/results?notice=${encodeURIComponent(filterNotice)}&q=${encodeURIComponent(filterQuery)}`,
        { cache: "no-store" }
      ),
    ]);
    const nJson = (await nRes.json()) as {
      success: boolean;
      notices?: RecruitmentNotice[];
    };
    const rJson = (await rRes.json()) as {
      success: boolean;
      results?: CandidateResult[];
    };
    return { nJson, rJson };
  }, [filterNotice, filterQuery]);

  const applyDashboardData = useCallback(
    ({
      nJson,
      rJson,
    }: {
      nJson: { success: boolean; notices?: RecruitmentNotice[] };
      rJson: { success: boolean; results?: CandidateResult[] };
    }) => {
      if (nJson.success && nJson.notices) {
        const fetchedNotices = nJson.notices;
        setNotices(fetchedNotices);
        if (fetchedNotices.length > 0) {
          setRNoticeSlug((prev) =>
            fetchedNotices.some((n) => n.slug === prev)
              ? prev
              : fetchedNotices[0].slug
          );
        }
      }
      if (rJson.success && rJson.results) {
        setResults(rJson.results);
      }
    },
    []
  );

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchDashboardData();
      applyDashboardData(data);
    } catch {
      setFeedback({ text: "Failed to load records from database.", type: "error" });
    } finally {
      setLoading(false);
    }
  }, [applyDashboardData, fetchDashboardData]);

  useEffect(() => {
    let cancelled = false;
    fetchDashboardData()
      .then((data) => {
        if (!cancelled) {
          applyDashboardData(data);
          setRUpdatedDate((prev) => prev || todayDdMmYyyy());
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFeedback({ text: "Failed to load records from database.", type: "error" });
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [applyDashboardData, fetchDashboardData]);

  const resetResultForm = () => {
    setEditingResultId(undefined);
    setRRollNo("");
    setRName("");
    setRFatherName("");
    setRCategory("UR");
    setRDob("");
    setRPost("");
    setRDivision("Lumding");
    setRStatus("Shortlisted for Document Verification");
    setRUpdatedDate(todayDdMmYyyy());
  };

  const resetNoticeForm = () => {
    setEditingNoticeId(undefined);
    setNSlug("");
    setNDate("");
    setNHeadline("");
    setNCardTitle("");
    setNCardDesc("Find your status by Roll No. and Date of Birth");
    setNSummary("");
    setNSortOrder("10");
    setNPublished(true);
  };

  const handleSaveResult = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSavingResult(true);
    try {
      const res = await fetch("/api/admin/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingResultId,
          notice_slug: rNoticeSlug,
          roll_no: rRollNo,
          name: rName,
          father_name: rFatherName,
          category: rCategory,
          dob: rDob,
          post: rPost,
          division: rDivision,
          status: rStatus,
          updated_date: rUpdatedDate || todayDdMmYyyy(),
        }),
      });
      const json = (await res.json()) as { success: boolean; message?: string };
      if (!json.success) {
        setFeedback({
          text: json.message || "Could not save candidate result.",
          type: "error",
        });
      } else {
        setFeedback({
          text: editingResultId
            ? "Candidate result updated."
            : "Candidate result saved to Neon Postgres.",
          type: "info",
        });
        resetResultForm();
        await loadAll();
      }
    } catch {
      setFeedback({ text: "Error saving candidate result.", type: "error" });
    } finally {
      setSavingResult(false);
    }
  };

  const handleBulkImport = async () => {
    setFeedback(null);
    const lines = bulkText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) {
      setFeedback({ text: "Paste at least one CSV line to import.", type: "error" });
      return;
    }

    const rows = lines.map((line) => {
      const cols = line.split(",").map((c) => c.trim());
      return {
        notice_slug: rNoticeSlug,
        roll_no: cols[0] || "",
        name: cols[1] || "",
        father_name: cols[2] || "",
        category: cols[3] || "",
        dob: cols[4] || "",
        post: cols[5] || "",
        division: cols[6] || "",
        status: cols[7] || "Shortlisted",
        updated_date: rUpdatedDate || todayDdMmYyyy(),
      };
    });

    const res = await fetch("/api/admin/results", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rows }),
    });
    const json = (await res.json()) as {
      success: boolean;
      count?: number;
      message?: string;
    };
    if (json.success) {
      setFeedback({
        text: `Imported ${json.count ?? 0} candidate result(s) into ${rNoticeSlug}.`,
        type: "info",
      });
      setBulkText("");
      setShowBulk(false);
      await loadAll();
    } else {
      setFeedback({ text: json.message || "Bulk import failed.", type: "error" });
    }
  };

  const handleDeleteResult = async (id: number) => {
    setFeedback(null);
    const res = await fetch(`/api/admin/results?id=${id}`, { method: "DELETE" });
    const json = (await res.json()) as { success: boolean; message?: string };
    if (json.success) {
      setFeedback({ text: "Candidate result deleted.", type: "info" });
      await loadAll();
    } else {
      setFeedback({ text: json.message || "Failed to delete.", type: "error" });
    }
  };

  const handleSaveNotice = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSavingNotice(true);
    try {
      const res = await fetch("/api/admin/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingNoticeId,
          slug: nSlug,
          notice_date: nDate,
          headline: nHeadline,
          card_title: nCardTitle,
          card_desc: nCardDesc,
          summary: nSummary,
          sort_order: Number(nSortOrder) || 0,
          is_published: nPublished,
        }),
      });
      const json = (await res.json()) as { success: boolean; message?: string };
      if (!json.success) {
        setFeedback({ text: json.message || "Could not save notice.", type: "error" });
      } else {
        setFeedback({
          text: editingNoticeId
            ? "Notice updated and published to Results page."
            : "New notice saved and published to Results page.",
          type: "info",
        });
        resetNoticeForm();
        await loadAll();
      }
    } catch {
      setFeedback({ text: "Error saving notice.", type: "error" });
    } finally {
      setSavingNotice(false);
    }
  };

  const handleDeleteNotice = async (id: number) => {
    setFeedback(null);
    const res = await fetch(`/api/admin/notices?id=${id}`, { method: "DELETE" });
    const json = (await res.json()) as { success: boolean; message?: string };
    if (json.success) {
      setFeedback({ text: "Notice deleted.", type: "info" });
      await loadAll();
    } else {
      setFeedback({ text: json.message || "Failed to delete notice.", type: "error" });
    }
  };

  return (
    <>
      <div className="admin-bar">
        <div className="tabs" role="tablist" aria-label="Admin sections" style={{ marginBottom: 0, minWidth: "320px" }}>
          <button
            type="button"
            className="tab"
            role="tab"
            aria-selected={tab === "results"}
            onClick={() => setTab("results")}
          >
            Candidate Results ({results.length})
          </button>
          <button
            type="button"
            className="tab"
            role="tab"
            aria-selected={tab === "notices"}
            onClick={() => setTab("notices")}
          >
            Recruitment Notices ({notices.length})
          </button>
        </div>
        <Link className="btn btn-outline btn-sm" href="/ministry/results.html">
          View Public Results Page &rarr;
        </Link>
        <button
          type="button"
          className="btn btn-sm btn-danger-outline"
          onClick={() => {
            sessionStorage.removeItem(SESSION_KEY);
            window.location.reload();
          }}
        >
          Sign Out
        </button>
      </div>

      {feedback && (
        <p
          className={`status-msg status-msg-${feedback.type}`}
          role="status"
          aria-live="polite"
          style={{ marginBottom: "20px" }}
        >
          {feedback.text}
        </p>
      )}

      {tab === "results" ? (
        <>
          <form className="admin-form" onSubmit={handleSaveResult}>
            <div className="admin-bar" style={{ marginBottom: "14px" }}>
              <h2 className="mt-0" style={{ marginBottom: 0, fontSize: "1.15rem" }}>
                {editingResultId ? "Edit Candidate Result" : "Add / Update Candidate Result"}
              </h2>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setShowBulk((b) => !b)}
              >
                {showBulk ? "Hide Bulk CSV Import" : "Bulk CSV Import"}
              </button>
            </div>

            {/* Shared datalist for notice slug combobox — always rendered */}
            <datalist id="notice-datalist">
              {notices.map((n) => (
                <option key={n.slug} value={n.slug}>
                  {n.card_title}
                </option>
              ))}
            </datalist>

            {showBulk ? (
              <div>
                <div className="admin-grid">
                  <div className="field">
                    <label htmlFor="bulk-notice">Target Notice</label>
                    <input
                      id="bulk-notice"
                      list="notice-datalist"
                      type="text"
                      placeholder="Select or type a notice slug…"
                      value={rNoticeSlug}
                      onChange={(e) => setRNoticeSlug(e.target.value)}
                    />
                  </div>
                  <div className="field field-full">
                    <label htmlFor="bulk-csv">
                      Paste CSV rows (`roll_no, name, father_name, category, DD/MM/YYYY, post, division, status`)
                    </label>
                    <textarea
                      id="bulk-csv"
                      placeholder="10024501, Rahul Das, Amal Das, UR, 15/06/1998, Track Maintainer IV, Lumding, Shortlisted for DV"
                      value={bulkText}
                      onChange={(e) => setBulkText(e.target.value)}
                    />
                  </div>
                </div>
                <div className="status-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => void handleBulkImport()}
                  >
                    Import CSV Rows
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="admin-grid">
                  <div className="field">
                    <label htmlFor="r-notice">Notification *</label>
                    <input
                      id="r-notice"
                      list="notice-datalist"
                      type="text"
                      required
                      placeholder="Select or type a notice slug…"
                      value={rNoticeSlug}
                      onChange={(e) => setRNoticeSlug(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="r-roll">Roll No. *</label>
                    <input
                      id="r-roll"
                      type="text"
                      required
                      placeholder="e.g. 24419117001234"
                      value={rRollNo}
                      onChange={(e) => setRRollNo(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="r-name">Candidate Name *</label>
                    <input
                      id="r-name"
                      type="text"
                      required
                      placeholder="Full name"
                      value={rName}
                      onChange={(e) => setRName(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="r-father">Father&apos;s Name</label>
                    <input
                      id="r-father"
                      type="text"
                      placeholder="Father's name"
                      value={rFatherName}
                      onChange={(e) => setRFatherName(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="r-cat">Category</label>
                    <input
                      id="r-cat"
                      type="text"
                      placeholder="UR / OBC / SC / ST / EWS"
                      value={rCategory}
                      onChange={(e) => setRCategory(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="r-dob">Date of Birth</label>
                    <input
                      id="r-dob"
                      type="text"
                      placeholder="DD/MM/YYYY"
                      value={rDob}
                      onChange={(e) => setRDob(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="r-post">Post</label>
                    <input
                      id="r-post"
                      type="text"
                      placeholder="e.g. Track Maintainer Gr. IV (Level-1)"
                      value={rPost}
                      onChange={(e) => setRPost(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="r-div">Division</label>
                    <input
                      id="r-div"
                      type="text"
                      placeholder="e.g. Lumding / Katihar / Rangiya"
                      value={rDivision}
                      onChange={(e) => setRDivision(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="r-status">Status *</label>
                    <input
                      id="r-status"
                      type="text"
                      required
                      placeholder="Shortlisted / Selected / Not Shortlisted"
                      value={rStatus}
                      onChange={(e) => setRStatus(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="r-updated">Updated Date</label>
                    <input
                      id="r-updated"
                      type="text"
                      placeholder="DD-MM-YYYY"
                      value={rUpdatedDate}
                      onChange={(e) => setRUpdatedDate(e.target.value)}
                    />
                  </div>
                </div>
                <div className="status-actions">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={savingResult}
                  >
                    {savingResult
                      ? "Saving..."
                      : editingResultId
                        ? "Update Result"
                        : "Save Result"}
                  </button>
                  {editingResultId && (
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={resetResultForm}
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
              </>
            )}
          </form>

          <div className="list-tools">
            <label className="list-search">
              <svg className="ico" aria-hidden="true">
                <use href="#i-search" />
              </svg>
              <span className="sr-only">Filter candidate results</span>
              <input
                type="search"
                placeholder="Search by Roll No., Name, Division..."
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
              />
            </label>
            <div className="field" style={{ minWidth: "240px" }}>
              <select
                aria-label="Filter by notice"
                value={filterNotice}
                onChange={(e) => setFilterNotice(e.target.value)}
              >
                <option value="all">All Notifications</option>
                {notices.map((n) => (
                  <option key={n.slug} value={n.slug}>
                    {n.card_title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="table-wrap">
            <table className="data-table wide">
              <thead>
                <tr>
                  <th scope="col">Notice</th>
                  <th scope="col">Roll No.</th>
                  <th scope="col">Name</th>
                  <th scope="col">DOB</th>
                  <th scope="col">Post / Division</th>
                  <th scope="col">Status</th>
                  <th scope="col">Updated</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={8}>Loading candidate results...</td>
                  </tr>
                ) : results.length === 0 ? (
                  <tr>
                    <td colSpan={8}>
                      No candidate results stored yet. Use the form above to add a
                      result.
                    </td>
                  </tr>
                ) : (
                  results.map((r) => (
                    <tr key={r.id}>
                      <td>
                        <span className="tag">{r.notice_slug}</span>
                      </td>
                      <td className="nowrap">
                        <strong>{r.roll_no}</strong>
                      </td>
                      <td>
                        {r.name}
                        {r.father_name ? (
                          <div className="muted" style={{ fontSize: ".82rem" }}>
                            S/o {r.father_name} ({r.category || "-"})
                          </div>
                        ) : null}
                      </td>
                      <td className="nowrap">{r.dob || "—"}</td>
                      <td>
                        {r.post || "—"}
                        {r.division ? ` · ${r.division}` : ""}
                      </td>
                      <td>{r.status}</td>
                      <td className="nowrap">{r.updated_date}</td>
                      <td>
                        <div className="admin-actions-cell">
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => {
                              setEditingResultId(r.id);
                              setRNoticeSlug(r.notice_slug);
                              setRRollNo(r.roll_no);
                              setRName(r.name);
                              setRFatherName(r.father_name);
                              setRCategory(r.category);
                              setRDob(r.dob);
                              setRPost(r.post);
                              setRDivision(r.division);
                              setRStatus(r.status);
                              setRUpdatedDate(r.updated_date);
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-danger-outline"
                            onClick={() => void handleDeleteResult(r.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          <form className="admin-form" onSubmit={handleSaveNotice}>
            <h2 className="mt-0" style={{ fontSize: "1.15rem" }}>
              {editingNoticeId
                ? "Edit Recruitment Notice"
                : "Add / Publish Recruitment Notice"}
            </h2>
            <div className="admin-grid">
              <div className="field">
                <label htmlFor="n-slug">Notice Slug *</label>
                <input
                  id="n-slug"
                  type="text"
                  required
                  placeholder="e.g. cen-02-2026"
                  value={nSlug}
                  onChange={(e) => setNSlug(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="n-date">Notice Date *</label>
                <input
                  id="n-date"
                  type="text"
                  required
                  placeholder="e.g. 26 November 2026"
                  value={nDate}
                  onChange={(e) => setNDate(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="n-order">Sort Order</label>
                <input
                  id="n-order"
                  type="number"
                  value={nSortOrder}
                  onChange={(e) => setNSortOrder(e.target.value)}
                />
              </div>
              <div className="field field-full">
                <label htmlFor="n-headline">Red Notice Headline *</label>
                <input
                  id="n-headline"
                  type="text"
                  required
                  placeholder="Kind Attention: Employment Notification No. ..."
                  value={nHeadline}
                  onChange={(e) => setNHeadline(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="n-card-title">Status Card Title *</label>
                <input
                  id="n-card-title"
                  type="text"
                  required
                  placeholder="Notice No. CEN-02/2026 (Level - 1)"
                  value={nCardTitle}
                  onChange={(e) => setNCardTitle(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="n-card-desc">Card Subtitle</label>
                <input
                  id="n-card-desc"
                  type="text"
                  value={nCardDesc}
                  onChange={(e) => setNCardDesc(e.target.value)}
                />
              </div>
              <div className="field">
                <label className="admin-check">
                  <input
                    type="checkbox"
                    checked={nPublished}
                    onChange={(e) => setNPublished(e.target.checked)}
                  />
                  Published on Results Page
                </label>
              </div>
              <div className="field field-full">
                <label htmlFor="n-summary">Summary Paragraph (Optional)</label>
                <textarea
                  id="n-summary"
                  placeholder="Provisional Panel / notice summary shown below headline..."
                  value={nSummary}
                  onChange={(e) => setNSummary(e.target.value)}
                />
              </div>
            </div>
            <div className="status-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={savingNotice}
              >
                {savingNotice
                  ? "Saving..."
                  : editingNoticeId
                    ? "Update Notice"
                    : "Publish Notice"}
              </button>
              {editingNoticeId && (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={resetNoticeForm}
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>

          <div className="table-wrap">
            <table className="data-table wide">
              <thead>
                <tr>
                  <th scope="col">Order</th>
                  <th scope="col">Slug</th>
                  <th scope="col">Date</th>
                  <th scope="col">Headline / Card Title</th>
                  <th scope="col">Status Link</th>
                  <th scope="col">Published</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {notices.map((n) => (
                  <tr key={n.id}>
                    <td>{n.sort_order}</td>
                    <td className="nowrap">
                      <span className="tag">{n.slug}</span>
                    </td>
                    <td className="nowrap">{n.notice_date}</td>
                    <td>
                      <strong>{n.headline}</strong>
                      <div className="muted" style={{ fontSize: ".85rem" }}>
                        {n.card_title}
                      </div>
                    </td>
                    <td className="nowrap">
                      <Link href={n.status_path}>{n.status_path}</Link>
                    </td>
                    <td>{n.is_published ? "Yes" : "Hidden"}</td>
                    <td>
                      <div className="admin-actions-cell">
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => {
                            setEditingNoticeId(n.id);
                            setNSlug(n.slug);
                            setNDate(n.notice_date);
                            setNHeadline(n.headline);
                            setNCardTitle(n.card_title);
                            setNCardDesc(n.card_desc);
                            setNSummary(n.summary);
                            setNSortOrder(String(n.sort_order));
                            setNPublished(n.is_published);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-danger-outline"
                          onClick={() => void handleDeleteNotice(n.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}
