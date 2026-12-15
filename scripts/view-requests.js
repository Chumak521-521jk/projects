const { DatabaseSync } = require("node:sqlite");
const fs = require("node:fs");
const path = require("node:path");

const file = path.join(__dirname, "..", "data", "requests.db");
if (!fs.existsSync(file)) {
  console.log("База данных не найдена: " + file);
  process.exit(0);
}

const db = new DatabaseSync(file, { readOnly: true });
try {
  const table = db
    .prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'requests'")
    .get();
  if (!table) {
    console.log("Таблица requests не найдена — в базе ещё нет заявок");
    process.exit(0);
  }

  const rows = db.prepare("SELECT * FROM requests ORDER BY id").all();

  if (rows.length === 0) {
    console.log("Заявок нет");
  } else {
    console.log("Всего заявок: " + rows.length);
    console.table(rows);
  }
} finally {
  db.close();
}
