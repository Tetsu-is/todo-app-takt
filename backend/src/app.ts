import type { Database } from "bun:sqlite";
import { Hono } from "hono";

type TodoRow = {
  id: number;
  title: string;
  completed: number;
};

export function createApp(database: Database) {
  const app = new Hono();

  app.get("/api/health", (context) => {
    const result = database.query("SELECT 1 AS ok").get();
    return context.json({ status: "ok", database: result });
  });

  app.get("/api/todos", (context) => {
    const rows = database
      .query<TodoRow, []>("SELECT id, title, completed FROM todos ORDER BY id ASC")
      .all();

    return context.json(
      rows.map((todo) => ({
        id: todo.id,
        title: todo.title,
        completed: todo.completed === 1,
      })),
    );
  });

  return app;
}
