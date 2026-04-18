import { app } from "./app.js";
import { env } from "./config/env.js";
import { db, ensureDatabaseReady } from "./config/db.js";

const start = async () => {
  try {
    await ensureDatabaseReady();
    await db.query("SELECT 1");
    app.listen(env.port, () => {
      console.log(`API listening on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error("Failed to start API", error);
    process.exit(1);
  }
};

start();
