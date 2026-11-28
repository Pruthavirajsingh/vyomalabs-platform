// Operator-only local command. No public credit-grant endpoint.
const { DatabaseSync } = require("node:sqlite");
const path = require("node:path");
const fs = require("node:fs");
const args = process.argv.slice(2);
const value = (key) => args[args.indexOf(key) + 1];
const email = value("--email"),
  count = Number(value("--credits")),
  reference = value("--reference");
if (
  !args.includes("--email") ||
  !args.includes("--credits") ||
  !args.includes("--reference") ||
  !email ||
  !Number.isInteger(count) ||
  count < 1 ||
  count > 1000 ||
  !reference ||
  reference.length > 160
) {
  console.error(
    "Usage: node scripts/grant-predict-credits.cjs --email buyer@example.com --credits 5 --reference unique-invoice-reference",
  );
  process.exit(1);
}
const file = path.join(process.cwd(), ".data/workspace.sqlite");
if (!fs.existsSync(file)) {
  console.error("Start the app and create the customer account first.");
  process.exit(1);
}
const db = new DatabaseSync(file);
db.exec("PRAGMA busy_timeout=5000");
try {
  db.exec("BEGIN IMMEDIATE");
  if (
    !db
      .prepare("PRAGMA table_info(users)")
      .all()
      .some((c) => c.name === "study_credits")
  )
    db.exec(
      "ALTER TABLE users ADD COLUMN study_credits INTEGER NOT NULL DEFAULT 0 CHECK(study_credits >= 0)",
    );
  db.exec(
    "CREATE TABLE IF NOT EXISTS predict_credit_grants(reference TEXT PRIMARY KEY,user_id TEXT NOT NULL,credits INTEGER NOT NULL,created INTEGER NOT NULL)",
  );
  const user = db
    .prepare("SELECT id FROM users WHERE lower(email)=lower(?)")
    .get(email);
  if (!user)
    throw Error("No matching account. Ask the customer to register first.");
  const previous = db
    .prepare("SELECT * FROM predict_credit_grants WHERE reference=?")
    .get(reference);
  if (previous && (previous.user_id !== user.id || previous.credits !== count))
    throw Error("That reference was already used with different details.");
  if (!previous) {
    db.prepare("UPDATE users SET study_credits=study_credits+? WHERE id=?").run(
      count,
      user.id,
    );
    db.prepare("INSERT INTO predict_credit_grants VALUES(?,?,?,?)").run(
      reference,
      user.id,
      count,
      Date.now(),
    );
  }
  const balance = db
    .prepare("SELECT study_credits FROM users WHERE id=?")
    .get(user.id).study_credits;
  db.exec("COMMIT");
  console.log(
    `${previous ? "Already applied; no duplicate credits." : "Credits activated."} Balance: ${balance}`,
  );
} catch (error) {
  db.exec("ROLLBACK");
  console.error(error.message);
  process.exitCode = 1;
} finally {
  db.close();
}
