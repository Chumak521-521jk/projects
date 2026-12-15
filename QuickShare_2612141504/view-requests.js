const { DatabaseSync } = require("node:sqlite");
const fs = require("node:fs");
const path = require("node:path");

const file = path.join(process.cwd(), "data", "requests.db");
if (!fs.existsSync(file)) {
  console.log("База данных не найдена: " + file);
  process.exit(0);
}

const db = new DatabaseSync(file, { readOnly: true });
const rows = db.prepare("SELECT * FROM requests ORDER BY id").all();

if (rows.length === 0) {
  console.log("Заявок нет");
} else {
  console.log("Всего заявок: " + rows.length);
  console.table(rows);
}
