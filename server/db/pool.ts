import "dotenv/config";
import pg from "pg";

const isTest = process.env.VITEST === "true";

const connectionString = isTest
  ? process.env.TEST_DATABASE_URL
  : process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    isTest
      ? "Не задан TEST_DATABASE_URL. Тесты остановлены."
      : "Не задан DATABASE_URL."
  );
}

if (isTest) {
  const db = new URL(connectionString);

  if (db.pathname !== "/kanban_test") {
    throw new Error("Тесты разрешены только для базы kanban_test!");
  }
}

export const pool = new pg.Pool({ connectionString });