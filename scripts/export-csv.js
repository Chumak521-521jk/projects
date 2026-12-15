const { DatabaseSync } = require("node:sqlite");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const file = path.join(root, "data", "requests.db");
const out = path.join(root, "exports", "requests.csv");

const fields = require(path.join(root, "src", "lib", "lead-fields.json"));

// Заголовок CSV -> колонка SQLite: id, поля заявки в общем порядке, дата создания
const columns = [
  ["id", "id"],
  ...fields.fields.map((field) => [field, fields.columns[field]]),
  ["createdAt", "created_at"],
];

const cell = (v) => {
  const s = String(v ?? "");
  return /[;"\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const writeCsv = (rows) => {
  const lines = [
    columns.map(([header]) => header),
    ...rows.map((row) => columns.map(([, column]) => row[column])),
  ].map((values) => values.map(cell).join(";"));

  fs.mkdirSync(path.dirname(out), { recursive: true });
  // BOM нужен, чтобы Excel правильно показал кириллицу
  fs.writeFileSync(out, "\uFEFF" + lines.join("\r\n") + "\r\n", "utf8");
  return out;
};

function main() {
  if (!fs.existsSync(file)) {
    console.log("База данных не найдена: " + file);
    console.log("Выгружен CSV только с заголовком: " + writeCsv([]));
    return;
  }
  const db = new DatabaseSync(file, { readOnly: true });
  try {
    const table = db
      .prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'requests'")
      .get();
    if (!table) {
      console.log("Таблица requests не найдена — заявок ещё нет");
      console.log("Выгружен CSV только с заголовком: " + writeCsv([]));
      return;
    }
    const rows = db.prepare("SELECT * FROM requests ORDER BY id").all();
    if (rows.length === 0) {
      console.log("Таблица requests пуста — заявок нет");
      console.log("Выгружен CSV только с заголовком: " + writeCsv([]));
      return;
    }

    console.log(`Выгружено заявок: ${rows.length}. Файл: ${writeCsv(rows)}`);
  } finally {
    db.close();
  }
}

try {
  main();
} catch (error) {
  console.error("Не удалось выгрузить CSV: " + error.message);
  process.exitCode = 1;
}
