import { readFileSync } from "node:fs";
import { parse } from "dotenv";

const config = parse(readFileSync(".env.test"));
const databaseUrl = config.TEST_DATABASE_URL;

if (!databaseUrl || new URL(databaseUrl).pathname !== "/kanban_test") {
  throw new Error("Тесты разрешены только на базе kanban_test");
}

if (!config.JWT_SECRET) {
  throw new Error("Не задан тестовый JWT_SECRET");
}

process.env.TEST_DATABASE_URL = databaseUrl;
process.env.JWT_SECRET = config.JWT_SECRET;