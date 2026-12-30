import { afterEach, describe, expect, test } from "bun:test";
import { Database } from "bun:sqlite";
import { createApp } from "./app";

const databases: Database[] = [];

function createTestApp() {
  const database = new Database(":memory:");
  databases.push(database);
  database.run(`
    CREATE TABLE todos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0
    )
  `);

  return { app: createApp(database), database };
}

afterEach(() => {
  databases.splice(0).forEach((database) => database.close());
});

describe("GET /api/todos", () => {
  test("returns an empty array when no todos exist", async () => {
    const { app } = createTestApp();

    const response = await app.request("/api/todos");

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual([]);
  });

  test("returns todos ordered by id with boolean completion values", async () => {
    const { app, database } = createTestApp();
    database
      .query("INSERT INTO todos (id, title, completed) VALUES (?, ?, ?)")
      .run(2, "完了したタスク", 1);
    database
      .query("INSERT INTO todos (id, title, completed) VALUES (?, ?, ?)")
      .run(1, "未完了のタスク", 0);

    const response = await app.request("/api/todos");

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual([
      { id: 1, title: "未完了のタスク", completed: false },
      { id: 2, title: "完了したタスク", completed: true },
    ]);
  });
});
