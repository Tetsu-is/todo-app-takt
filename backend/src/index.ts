import { Hono } from "hono";
import { db } from "./db";

const app = new Hono();

app.get("/api/health", (context) => {
  const database = db.query("SELECT 1 AS ok").get();
  return context.json({ status: "ok", database });
});

export default {
  port: Number(process.env.PORT ?? 3000),
  fetch: app.fetch,
};
