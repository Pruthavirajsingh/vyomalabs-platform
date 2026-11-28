import "server-only";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import path from "node:path";
import {
  randomBytes,
  randomUUID,
  createHash,
  scrypt,
  timingSafeEqual,
} from "node:crypto";
import { cookies } from "next/headers";
import type { SavedWork, WorkspaceUser } from "./workspace";

const COOKIE = "vyoma_session";
const SESSION_AGE = 60 * 60 * 24 * 7;
export function studyCredits(userId: string): number {
  return (
    (
      db().prepare("SELECT study_credits FROM users WHERE id=?").get(userId) as
        | { study_credits: number }
        | undefined
    )?.study_credits ?? 0
  );
}
export function studyCreditCovered(userId: string, studyId: string) {
  return !!db()
    .prepare(
      "SELECT study_id FROM predict_credit_runs WHERE user_id=? AND study_id=?",
    )
    .get(userId, studyId);
}
/** A failed/interrupted study retries under the same credit; duplicates are new studies. */
export function withStudyCredit<T>(
  userId: string,
  studyId: string,
  start: () => T,
): T {
  const connection = db();
  connection.exec("BEGIN IMMEDIATE");
  try {
    const paid = connection
      .prepare("SELECT user_id FROM predict_credit_runs WHERE study_id=?")
      .get(studyId) as { user_id: string } | undefined;
    if (paid && paid.user_id !== userId)
      throw new Error("Study credit ownership mismatch.");
    if (!paid) {
      const changed = connection
        .prepare(
          "UPDATE users SET study_credits=study_credits-1 WHERE id=? AND study_credits>0",
        )
        .run(userId);
      if (!Number(changed.changes)) throw new Error("NO_STUDY_CREDITS");
      connection
        .prepare("INSERT INTO predict_credit_runs VALUES(?,?,?)")
        .run(studyId, userId, Date.now());
    }
    const result = start();
    connection.exec("COMMIT");
    return result;
  } catch (error) {
    connection.exec("ROLLBACK");
    throw error;
  }
}
let database: DatabaseSync | undefined;
function db() {
  if (database) return database;
  const dir = path.join(process.cwd(), ".data");
  mkdirSync(dir, { recursive: true });
  database = new DatabaseSync(path.join(dir, "workspace.sqlite"));
  database.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, name TEXT NOT NULL, hash TEXT NOT NULL, salt TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS avatars (user_id TEXT PRIMARY KEY, image TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS work (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, tool TEXT NOT NULL, title TEXT NOT NULL, content TEXT NOT NULL, updated_at INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS attempts (key TEXT PRIMARY KEY, count INTEGER NOT NULL, until INTEGER NOT NULL);
  `);
  const columns = database.prepare("PRAGMA table_info(users)").all() as {
    name: string;
  }[];
  if (!columns.some((c) => c.name === "study_credits"))
    database.exec(
      "ALTER TABLE users ADD COLUMN study_credits INTEGER NOT NULL DEFAULT 0 CHECK(study_credits >= 0)",
    );
  database.exec(
    "CREATE TABLE IF NOT EXISTS predict_credit_runs (study_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, created INTEGER NOT NULL)",
  );
  return database;
}
type UserRow = WorkspaceUser & { hash: string; salt: string };
function passwordHash(password: string, salt: string): Promise<Buffer> {
  return new Promise((resolve, reject) =>
    scrypt(password, salt, 64, (error, result) =>
      error ? reject(error) : resolve(result),
    ),
  );
}
const digest = (value: string) =>
  createHash("sha256").update(value).digest("hex");
export function allowAuthAttempt(key: string) {
  const now = Date.now();
  const id = digest(key);
  const row = db()
    .prepare("SELECT count, until FROM attempts WHERE key = ?")
    .get(id) as { count: number; until: number } | undefined;
  if (row && row.until > now && row.count >= 10) return false;
  if (!row || row.until <= now)
    db()
      .prepare("INSERT OR REPLACE INTO attempts VALUES (?, 1, ?)")
      .run(id, now + 15 * 60_000);
  else
    db().prepare("UPDATE attempts SET count = count + 1 WHERE key = ?").run(id);
  return true;
}
export async function registerUser(
  email: string,
  name: string,
  password: string,
) {
  const salt = randomBytes(24).toString("hex");
  const hash = (await passwordHash(password, salt)).toString("hex");
  const user = { id: randomUUID(), name, email };
  try {
    db()
      .prepare(
        "INSERT INTO users(id,email,name,hash,salt) VALUES (?, ?, ?, ?, ?)",
      )
      .run(user.id, email, name, hash, salt);
  } catch (error) {
    if (String(error).includes("UNIQUE")) return undefined;
    throw error;
  }
  return user;
}
export async function verifyUser(email: string, password: string) {
  const row = db().prepare("SELECT * FROM users WHERE email = ?").get(email) as
    | UserRow
    | undefined;
  const hash = await passwordHash(
    password,
    row?.salt || "vyoma-dummy-password-check",
  );
  if (!row || !timingSafeEqual(hash, Buffer.from(row.hash, "hex")))
    return undefined;
  return { id: row.id, name: row.name, email: row.email };
}
export async function startSession(userId: string) {
  const jar = await cookies();
  const previous = jar.get(COOKIE)?.value;
  if (previous)
    db().prepare("DELETE FROM sessions WHERE token = ?").run(digest(previous));
  const token = randomBytes(32).toString("hex");
  db().prepare("DELETE FROM sessions WHERE expires <= ?").run(Date.now());
  db()
    .prepare("INSERT INTO sessions VALUES (?, ?, ?)")
    .run(digest(token), userId, Date.now() + SESSION_AGE * 1000);
  jar.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_AGE,
  });
}
export async function currentUser(): Promise<WorkspaceUser | undefined> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return undefined;
  const user = db()
    .prepare(
      "SELECT u.id, u.name, u.email, a.image AS avatar FROM users u JOIN sessions s ON s.user_id = u.id LEFT JOIN avatars a ON a.user_id = u.id WHERE s.token = ? AND s.expires > ?",
    )
    .get(digest(token), Date.now()) as WorkspaceUser | undefined;
  return user ? { ...user } : undefined;
}
export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token)
    db().prepare("DELETE FROM sessions WHERE token = ?").run(digest(token));
  jar.delete(COOKIE);
}
export function setUserAvatar(userId: string, image: string | null) {
  if (image === null)
    db().prepare("DELETE FROM avatars WHERE user_id = ?").run(userId);
  else
    db()
      .prepare("INSERT OR REPLACE INTO avatars (user_id, image) VALUES (?, ?)")
      .run(userId, image);
}
export function listWork(
  userId: string,
  tools?: readonly string[],
): SavedWork[] {
  const rows = db()
    .prepare(
      `SELECT id, tool, title, content, updated_at AS updatedAt FROM work WHERE user_id = ?${tools?.length ? ` AND tool IN (${tools.map(() => "?").join(",")})` : ""} ORDER BY updated_at DESC LIMIT 100`,
    )
    .all(userId, ...(tools || [])) as SavedWork[];
  return rows.map((row) => ({ ...row }));
}
export function saveWork(userId: string, item: SavedWork) {
  const existing = db()
    .prepare("SELECT user_id, tool FROM work WHERE id = ?")
    .get(item.id) as { user_id: string; tool: string } | undefined;
  if (existing && (existing.user_id !== userId || existing.tool !== item.tool))
    return false;
  db()
    .prepare(
      "INSERT INTO work VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET title=excluded.title, content=excluded.content, updated_at=excluded.updated_at",
    )
    .run(item.id, userId, item.tool, item.title, item.content, item.updatedAt);
  return true;
}
export function deleteWork(userId: string, id: string) {
  db().prepare("DELETE FROM work WHERE id = ? AND user_id = ?").run(id, userId);
}
export function renameUser(userId: string, name: string) {
  db().prepare("UPDATE users SET name = ? WHERE id = ?").run(name, userId);
}
