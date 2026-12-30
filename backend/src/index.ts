import { createApp } from "./app";
import { db } from "./db";

const app = createApp(db);

export default {
  port: Number(process.env.PORT ?? 3000),
  fetch: app.fetch,
};
