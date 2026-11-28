import "server-only";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { Study, StudyInput, StudySummary, Result } from "./types";
import type { TeardownSummary } from "./teardown-types";
let database: DatabaseSync | undefined;
function db() {
  if (database) return database;
  mkdirSync(path.join(process.cwd(), ".data"), { recursive: true });
  database = new DatabaseSync(path.join(process.cwd(), ".data/predict.sqlite"));
  database.exec(`PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS studies (id TEXT PRIMARY KEY, owner TEXT NOT NULL, input TEXT NOT NULL, status TEXT NOT NULL, progress INTEGER NOT NULL DEFAULT 0, total INTEGER NOT NULL, error TEXT, result TEXT, created INTEGER NOT NULL, updated INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS studies_owner ON studies(owner, updated);
    CREATE UNIQUE INDEX IF NOT EXISTS studies_one_active ON studies(owner) WHERE status='running';
    CREATE TABLE IF NOT EXISTS images (id TEXT PRIMARY KEY, owner TEXT NOT NULL, bytes BLOB NOT NULL, created INTEGER NOT NULL);`);
  database.exec(
    `CREATE TABLE IF NOT EXISTS teardowns (key TEXT PRIMARY KEY, owner TEXT NOT NULL, study_id TEXT NOT NULL, status TEXT NOT NULL, data TEXT, updated INTEGER NOT NULL);`,
  );
  return database;
}
type Row = {
  id: string;
  input: string;
  status: Study["status"];
  progress: number;
  total: number;
  error: string | null;
  result: string | null;
  created: number;
  updated: number;
};
const decode = (r: Row): Study => ({
  id: r.id,
  input: JSON.parse(r.input),
  status: r.status,
  progress: r.progress,
  total: r.total,
  error: r.error || undefined,
  result: r.result ? JSON.parse(r.result) : undefined,
  createdAt: r.created,
  updatedAt: r.updated,
});
export function study(owner: string, id: string): Study | undefined {
  // An interrupted local worker becomes retryable instead of staying running forever.
  db()
    .prepare(
      "UPDATE studies SET status='failed', error='The run was interrupted or exceeded its time limit. You can retry it.', updated=? WHERE owner=? AND status='running' AND updated < ?",
    )
    .run(Date.now(), owner, Date.now() - 20 * 60_000);
  const row = db()
    .prepare("SELECT * FROM studies WHERE owner=? AND id=?")
    .get(owner, id) as Row | undefined;
  return row ? decode(row) : undefined;
}
export function studies(owner: string): StudySummary[] {
  return (
    db()
      .prepare(
        "SELECT id,input,status,progress,total,error,created,updated FROM studies WHERE owner=? ORDER BY updated DESC LIMIT 100",
      )
      .all(owner) as unknown as Row[]
  ).map((r) => {
    const v = decode({ ...r, result: null });
    return {
      id: v.id,
      name: v.input.name,
      mode: v.input.mode,
      conceptCount: v.input.concepts.length,
      sampleSize: v.input.sampleSize,
      status: v.status,
      progress: v.progress,
      total: v.total,
      error: v.error,
      createdAt: v.createdAt,
      updatedAt: v.updatedAt,
    };
  });
}
export function saveStudy(
  owner: string,
  input: StudyInput,
  id?: string,
): Study {
  const existing = id ? study(owner, id) : undefined;
  if (id && !existing) throw new Error("Study not found.");
  if (existing?.status === "running")
    throw new Error("Wait for this run to finish before editing.");
  const now = Date.now(),
    key = id || randomUUID();
  db()
    .prepare(
      "INSERT INTO studies(id,owner,input,status,progress,total,created,updated) VALUES(?,?,?,'draft',0,?,?,?) ON CONFLICT(id) DO UPDATE SET input=excluded.input,status='draft',progress=0,total=excluded.total,result=NULL,error=NULL,updated=excluded.updated",
    )
    .run(
      key,
      owner,
      JSON.stringify(input),
      input.sampleSize * input.concepts.length,
      existing?.createdAt || now,
      now,
    );
  return study(owner, key)!;
}
export function startStudy(owner: string, id: string): Study {
  const current = study(owner, id);
  if (!current) throw new Error("Study not found.");
  if (current.status === "running")
    throw new Error("This study is already running.");
  if (current.status === "completed")
    throw new Error(
      "Duplicate a completed study to preserve its recorded results.",
    );
  const active = db()
    .prepare("SELECT id FROM studies WHERE owner=? AND status='running'")
    .get(owner);
  if (active)
    throw new Error("Let your current run finish before starting another.");
  db()
    .prepare(
      "UPDATE studies SET status='running',progress=0,result=NULL,error=NULL,updated=? WHERE owner=? AND id=?",
    )
    .run(Date.now(), owner, id);
  return study(owner, id)!;
}
export function updateProgress(owner: string, id: string, progress: number) {
  db()
    .prepare(
      "UPDATE studies SET progress=?,updated=? WHERE owner=? AND id=? AND status='running'",
    )
    .run(progress, Date.now(), owner, id);
}
export function finishStudy(owner: string, id: string, result: Result) {
  db()
    .prepare(
      "UPDATE studies SET status='completed',result=?,progress=total,updated=? WHERE owner=? AND id=? AND status='running'",
    )
    .run(JSON.stringify(result), Date.now(), owner, id);
}
export function failStudy(owner: string, id: string, error: string) {
  db()
    .prepare(
      "UPDATE studies SET status='failed',error=?,updated=? WHERE owner=? AND id=? AND status='running'",
    )
    .run(error, Date.now(), owner, id);
}
export function deleteStudy(owner: string, id: string) {
  const current = study(owner, id);
  if (current?.status === "running")
    throw new Error("A running study cannot be deleted.");
  db().prepare("DELETE FROM studies WHERE owner=? AND id=?").run(owner, id);
  db()
    .prepare("DELETE FROM teardowns WHERE owner=? AND study_id=?")
    .run(owner, id);
  for (const concept of current?.input.concepts || []) {
    if (!concept.image) continue;
    const referenced = (
      db().prepare("SELECT input FROM studies WHERE owner=?").all(owner) as {
        input: string;
      }[]
    ).some((row) =>
      (JSON.parse(row.input) as StudyInput).concepts.some(
        (c) => c.image === concept.image,
      ),
    );
    if (!referenced)
      db()
        .prepare("DELETE FROM images WHERE owner=? AND id=?")
        .run(owner, concept.image.split("/").pop()!);
  }
}
export function addImage(owner: string, bytes: Buffer) {
  const referenced = new Set(
    (
      db().prepare("SELECT input FROM studies WHERE owner=?").all(owner) as {
        input: string;
      }[]
    ).flatMap((row) =>
      (JSON.parse(row.input) as StudyInput).concepts.map((c) =>
        c.image?.split("/").pop(),
      ),
    ),
  );
  const stale = db()
    .prepare("SELECT id FROM images WHERE owner=? AND created<?")
    .all(owner, Date.now() - 24 * 60 * 60_000) as { id: string }[];
  stale.forEach((row) => {
    if (!referenced.has(row.id))
      db()
        .prepare("DELETE FROM images WHERE owner=? AND id=?")
        .run(owner, row.id);
  });
  const id = randomUUID();
  db()
    .prepare("INSERT INTO images VALUES(?,?,?,?)")
    .run(id, owner, bytes, Date.now());
  return `/api/predict/images/${id}`;
}
export function image(owner: string, id: string): Buffer | undefined {
  const row = db()
    .prepare("SELECT bytes FROM images WHERE owner=? AND id=?")
    .get(owner, id) as { bytes: Uint8Array } | undefined;
  return row ? Buffer.from(row.bytes) : undefined;
}

export function claimTeardown(
  owner: string,
  studyId: string,
  key: string,
): { summary?: TeardownSummary; pending?: boolean; claimed?: boolean } {
  const row = db()
    .prepare("SELECT data,status FROM teardowns WHERE owner=? AND key=?")
    .get(owner, key) as { data: string | null; status: string } | undefined;
  if (row?.status === "ready" && row.data)
    return { summary: JSON.parse(row.data) };
  const changed = db()
    .prepare(
      "INSERT INTO teardowns(key,owner,study_id,status,updated) VALUES(?,?,?,'pending',?) ON CONFLICT(key) DO UPDATE SET status='pending',data=NULL,updated=excluded.updated WHERE teardowns.owner=excluded.owner AND (teardowns.status='failed' OR (teardowns.status='pending' AND teardowns.updated<?))",
    )
    .run(key, owner, studyId, Date.now(), Date.now() - 180_000);
  return Number(changed.changes) ? { claimed: true } : { pending: true };
}
export function saveTeardown(
  owner: string,
  key: string,
  summary: TeardownSummary,
) {
  db()
    .prepare(
      "UPDATE teardowns SET status='ready',data=?,updated=? WHERE owner=? AND key=?",
    )
    .run(JSON.stringify(summary), Date.now(), owner, key);
}
export function failTeardown(owner: string, key: string) {
  db()
    .prepare(
      "UPDATE teardowns SET status='failed',updated=? WHERE owner=? AND key=?",
    )
    .run(Date.now(), owner, key);
}
