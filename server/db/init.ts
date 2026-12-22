
import { pool } from "./pool.ts";
import { readFile } from "node:fs/promises";
import path from "node:path";

async function init() {
  try {
    const sql = await readFile(
      path.join(process.cwd(), "db", "schema.sql"),
      "utf8"
    );

    await pool.query(sql);

    console.log("Таблицы успешно созданы!");
  } catch (error) {
    console.error("Ошибка создания таблиц:", error);
  } finally {
    await pool.end();
  }
}

init();
