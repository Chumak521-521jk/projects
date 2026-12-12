import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import path from "node:path";

type RequestRecord = {
  name: string;
  email: string;
  phone: string;
  birthDate: string;
  gender: string;
  city: string;
  description: string;
};

let db: DatabaseSync | null = null;

function getDb() {
  if (!db) {
    const dir = path.join(process.cwd(), "data");
    mkdirSync(dir, { recursive: true });
    db = new DatabaseSync(path.join(dir, "requests.db"));
    db.exec(`CREATE TABLE IF NOT EXISTS requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      birth_date TEXT NOT NULL,
      gender TEXT NOT NULL DEFAULT '',
      city TEXT NOT NULL,
      description TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`);

    const existing = new Set(
      db
        .prepare("PRAGMA table_info(requests)")
        .all()
        .map((c) => String((c as { name: unknown }).name)),
    );
    if (!existing.has("phone")) {
      db.exec("ALTER TABLE requests ADD COLUMN phone TEXT NOT NULL DEFAULT ''");
    }
    if (!existing.has("gender")) {
      db.exec("ALTER TABLE requests ADD COLUMN gender TEXT NOT NULL DEFAULT ''");
    }
  }
  return db;
}

export function saveRequest(r: RequestRecord) {
  getDb()
    .prepare(
      "INSERT INTO requests (name, email, phone, birth_date, gender, city, description) VALUES (?, ?, ?, ?, ?, ?, ?)",
    )
    .run(r.name, r.email, r.phone, r.birthDate, r.gender, r.city, r.description);
}
