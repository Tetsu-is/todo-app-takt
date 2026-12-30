import { Database } from "bun:sqlite";

export const db = new Database(process.env.DB_PATH ?? "todo.db", {
  create: true,
});

db.run(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0
  )
`);
