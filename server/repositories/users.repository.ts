
import { pool } from "../db/pool.ts";
import type { User } from "../types/user.ts";

export type StoredUser = User & {
  password: string;
};

export async function findUserByEmail(
  email: string
): Promise<StoredUser | undefined> {
  const result = await pool.query(
    "SELECT id, email, password, role FROM users WHERE email = $1",
    [email]
  );

  if (result.rows.length === 0) return undefined;

  const row = result.rows[0];

  return {
    id: String(row.id),
    email: row.email,
    password: row.password,
    role: row.role,
  };
}

export async function createUser(
  email: string,
  password: string
): Promise<User> {
  const result = await pool.query(
    `INSERT INTO users (email, password, role)
     VALUES ($1, $2, $3)
     RETURNING id, email, role`,
    [email, password, "user"]
  );

  const row = result.rows[0];

  return {
    id: String(row.id),
    email: row.email,
    role: row.role,
  };
}
