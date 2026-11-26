import { Pool } from "pg";

export interface RecruitmentNotice {
  id: number;
  slug: string;
  notice_date: string;
  headline: string;
  card_title: string;
  card_desc: string;
  summary: string;
  status_path: string;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface CandidateResult {
  id: number;
  notice_slug: string;
  roll_no: string;
  name: string;
  father_name: string;
  category: string;
  dob: string;
  post: string;
  division: string;
  status: string;
  updated_date: string;
  created_at: string;
  updated_at: string;
}

declare global {
  var __nfrPgPool: Pool | undefined;
  var __nfrSchemaReady: Promise<void> | undefined;
}

function getPool(): Pool {
  const connStr = process.env.DATABASE_URL;
  if (!connStr) {
    throw new Error("DATABASE_URL environment variable is not configured.");
  }
  if (!globalThis.__nfrPgPool) {
    globalThis.__nfrPgPool = new Pool({
      connectionString: connStr,
      max: 10,
      ssl: { rejectUnauthorized: false },
    });
  }
  return globalThis.__nfrPgPool;
}

export async function ensureSchemaAndSeed(): Promise<void> {
  if (!globalThis.__nfrSchemaReady) {
    globalThis.__nfrSchemaReady = (async () => {
      const pool = getPool();
      await pool.query(`
        CREATE TABLE IF NOT EXISTS recruitment_notices (
          id SERIAL PRIMARY KEY,
          slug TEXT UNIQUE NOT NULL,
          notice_date TEXT NOT NULL,
          headline TEXT NOT NULL,
          card_title TEXT NOT NULL,
          card_desc TEXT NOT NULL DEFAULT 'Find your status by Roll No. and Date of Birth',
          summary TEXT NOT NULL DEFAULT '',
          status_path TEXT NOT NULL,
          is_published BOOLEAN NOT NULL DEFAULT TRUE,
          sort_order INTEGER NOT NULL DEFAULT 0,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS candidate_results (
          id SERIAL PRIMARY KEY,
          notice_slug TEXT NOT NULL REFERENCES recruitment_notices(slug) ON DELETE CASCADE ON UPDATE CASCADE,
          roll_no TEXT NOT NULL,
          name TEXT NOT NULL,
          father_name TEXT NOT NULL DEFAULT '',
          category TEXT NOT NULL DEFAULT '',
          dob TEXT NOT NULL DEFAULT '',
          post TEXT NOT NULL DEFAULT '',
          division TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL,
          updated_date TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          UNIQUE (notice_slug, roll_no)
        );

        CREATE INDEX IF NOT EXISTS idx_candidate_results_roll_no
          ON candidate_results (LOWER(roll_no));
      `);

    })().catch((err) => {
      globalThis.__nfrSchemaReady = undefined;
      throw err;
    });
  }
  return globalThis.__nfrSchemaReady;
}

export async function getPublishedNotices(): Promise<RecruitmentNotice[]> {
  await ensureSchemaAndSeed();
  const res = await getPool().query<RecruitmentNotice>(
    `SELECT * FROM recruitment_notices WHERE is_published = TRUE ORDER BY sort_order ASC, id ASC`
  );
  return res.rows;
}

export async function getAllNotices(): Promise<RecruitmentNotice[]> {
  await ensureSchemaAndSeed();
  const res = await getPool().query<RecruitmentNotice>(
    `SELECT * FROM recruitment_notices ORDER BY sort_order ASC, id ASC`
  );
  return res.rows;
}

export async function getNoticeBySlug(slug: string): Promise<RecruitmentNotice | null> {
  await ensureSchemaAndSeed();
  const res = await getPool().query<RecruitmentNotice>(
    `SELECT * FROM recruitment_notices WHERE slug = $1 LIMIT 1`,
    [slug]
  );
  return res.rows[0] ?? null;
}

export async function findCandidateStatus(params: {
  noticeSlug?: string;
  rollNo: string;
  dob?: string;
}): Promise<(CandidateResult & { card_title?: string }) | null> {
  await ensureSchemaAndSeed();
  const roll = params.rollNo.trim();
  const dob = (params.dob || "").trim();
  const slug = (params.noticeSlug || "").trim();

  const conditions: string[] = [`LOWER(TRIM(cr.roll_no)) = LOWER($1)`];
  const values: string[] = [roll];
  let idx = 2;

  if (slug && slug !== "all") {
    conditions.push(`cr.notice_slug = $${idx++}`);
    values.push(slug);
  }
  if (dob) {
    conditions.push(`TRIM(cr.dob) = $${idx++}`);
    values.push(dob);
  }

  const sql = `
    SELECT cr.*, rn.card_title
    FROM candidate_results cr
    LEFT JOIN recruitment_notices rn ON rn.slug = cr.notice_slug
    WHERE ${conditions.join(" AND ")}
    ORDER BY cr.updated_at DESC, cr.id DESC
    LIMIT 1
  `;
  const res = await getPool().query<CandidateResult & { card_title?: string }>(sql, values);
  return res.rows[0] ?? null;
}

export async function listCandidateResults(params?: {
  noticeSlug?: string;
  q?: string;
}): Promise<CandidateResult[]> {
  await ensureSchemaAndSeed();
  const conditions: string[] = [];
  const values: string[] = [];
  let idx = 1;

  if (params?.noticeSlug && params.noticeSlug !== "all") {
    conditions.push(`notice_slug = $${idx++}`);
    values.push(params.noticeSlug);
  }
  if (params?.q && params.q.trim()) {
    const like = `%${params.q.trim()}%`;
    conditions.push(
      `(roll_no ILIKE $${idx} OR name ILIKE $${idx} OR post ILIKE $${idx} OR division ILIKE $${idx} OR status ILIKE $${idx})`
    );
    values.push(like);
    idx++;
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const res = await getPool().query<CandidateResult>(
    `SELECT * FROM candidate_results ${where} ORDER BY updated_at DESC, id DESC LIMIT 500`,
    values
  );
  return res.rows;
}

export async function upsertCandidateResult(input: {
  id?: number;
  notice_slug: string;
  roll_no: string;
  name: string;
  father_name?: string;
  category?: string;
  dob?: string;
  post?: string;
  division?: string;
  status: string;
  updated_date: string;
}): Promise<CandidateResult> {
  await ensureSchemaAndSeed();
  const pool = getPool();

  if (input.id) {
    const res = await pool.query<CandidateResult>(
      `UPDATE candidate_results
       SET notice_slug = $1, roll_no = $2, name = $3, father_name = $4, category = $5,
           dob = $6, post = $7, division = $8, status = $9, updated_date = $10, updated_at = NOW()
       WHERE id = $11
       RETURNING *`,
      [
        input.notice_slug.trim(),
        input.roll_no.trim(),
        input.name.trim(),
        (input.father_name || "").trim(),
        (input.category || "").trim(),
        (input.dob || "").trim(),
        (input.post || "").trim(),
        (input.division || "").trim(),
        input.status.trim(),
        input.updated_date.trim(),
        input.id,
      ]
    );
    if (!res.rows[0]) {
      throw new Error("Result record not found.");
    }
    return res.rows[0];
  }

  const res = await pool.query<CandidateResult>(
    `INSERT INTO candidate_results
      (notice_slug, roll_no, name, father_name, category, dob, post, division, status, updated_date)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     ON CONFLICT (notice_slug, roll_no) DO UPDATE SET
      name = EXCLUDED.name,
      father_name = EXCLUDED.father_name,
      category = EXCLUDED.category,
      dob = EXCLUDED.dob,
      post = EXCLUDED.post,
      division = EXCLUDED.division,
      status = EXCLUDED.status,
      updated_date = EXCLUDED.updated_date,
      updated_at = NOW()
     RETURNING *`,
    [
      input.notice_slug.trim(),
      input.roll_no.trim(),
      input.name.trim(),
      (input.father_name || "").trim(),
      (input.category || "").trim(),
      (input.dob || "").trim(),
      (input.post || "").trim(),
      (input.division || "").trim(),
      input.status.trim(),
      input.updated_date.trim(),
    ]
  );
  return res.rows[0];
}

export async function deleteCandidateResult(id: number): Promise<boolean> {
  await ensureSchemaAndSeed();
  const res = await getPool().query(`DELETE FROM candidate_results WHERE id = $1`, [id]);
  return (res.rowCount ?? 0) > 0;
}

export async function upsertNotice(input: {
  id?: number;
  slug: string;
  notice_date: string;
  headline: string;
  card_title: string;
  card_desc?: string;
  summary?: string;
  status_path?: string;
  is_published?: boolean;
  sort_order?: number;
}): Promise<RecruitmentNotice> {
  await ensureSchemaAndSeed();
  const pool = getPool();
  const cleanSlug = input.slug
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-|-$/g, "");

  const computedPath =
    input.status_path?.trim() ||
    (cleanSlug === "cen-01-2019"
      ? "/ministry/cen-01-2019-status.php"
      : cleanSlug === "cen-08-2024"
        ? "/ministry/cen-08-2024-status.php"
        : `/ministry/status/${cleanSlug}`);

  if (input.id) {
    const res = await pool.query<RecruitmentNotice>(
      `UPDATE recruitment_notices
       SET slug = $1, notice_date = $2, headline = $3, card_title = $4, card_desc = $5,
           summary = $6, status_path = $7, is_published = $8, sort_order = $9, updated_at = NOW()
       WHERE id = $10
       RETURNING *`,
      [
        cleanSlug,
        input.notice_date.trim(),
        input.headline.trim(),
        input.card_title.trim(),
        (input.card_desc || "Find your status by Roll No. and Date of Birth").trim(),
        (input.summary || "").trim(),
        computedPath,
        input.is_published ?? true,
        input.sort_order ?? 0,
        input.id,
      ]
    );
    if (!res.rows[0]) {
      throw new Error("Notice not found.");
    }
    return res.rows[0];
  }

  const res = await pool.query<RecruitmentNotice>(
    `INSERT INTO recruitment_notices
      (slug, notice_date, headline, card_title, card_desc, summary, status_path, is_published, sort_order)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     ON CONFLICT (slug) DO UPDATE SET
      notice_date = EXCLUDED.notice_date,
      headline = EXCLUDED.headline,
      card_title = EXCLUDED.card_title,
      card_desc = EXCLUDED.card_desc,
      summary = EXCLUDED.summary,
      status_path = EXCLUDED.status_path,
      is_published = EXCLUDED.is_published,
      sort_order = EXCLUDED.sort_order,
      updated_at = NOW()
     RETURNING *`,
    [
      cleanSlug,
      input.notice_date.trim(),
      input.headline.trim(),
      input.card_title.trim(),
      (input.card_desc || "Find your status by Roll No. and Date of Birth").trim(),
      (input.summary || "").trim(),
      computedPath,
      input.is_published ?? true,
      input.sort_order ?? 0,
    ]
  );
  return res.rows[0];
}

export async function deleteNotice(id: number): Promise<boolean> {
  await ensureSchemaAndSeed();
  const res = await getPool().query(`DELETE FROM recruitment_notices WHERE id = $1`, [id]);
  return (res.rowCount ?? 0) > 0;
}
