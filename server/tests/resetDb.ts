import { readFile } from "node:fs/promises";
import { pool } from "../db/pool.ts";

export async function resetDb() {
  const client = await pool.connect();

  try {
    const result = await client.query("SELECT current_database()");

    if (result.rows[0].current_database !== "kanban_test") {
      throw new Error("Сброс рабочей базы запрещён");
    }

    const schema = await readFile(
      new URL("../db/schema.sql", import.meta.url),
      "utf8"
    );
    const seed = await readFile(
      new URL("../db/seed.sql", import.meta.url),
      "utf8"
    );

    await client.query("BEGIN");
    try {
      await client.query(schema);
      await client.query("TRUNCATE TABLE cards, users RESTART IDENTITY");
      await client.query(seed);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    }
  } finally {
    client.release();
  }
}