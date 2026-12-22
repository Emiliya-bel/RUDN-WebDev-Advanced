
import { pool } from "../db/pool.ts";
import type { Card } from "../types/card.ts";

function mapCard(row: any): Card {
  return {
    id: String(row.id),
    title: row.title,
    isDone: row.is_done,
    isUrgent: row.is_urgent,
    ownerId: String(row.owner_id),
  };
}

export async function findAllCards(hideDone?: boolean): Promise<Card[]> {
  const result = hideDone
    ? await pool.query("SELECT * FROM cards WHERE is_done = $1", [false])
    : await pool.query("SELECT * FROM cards");

  return result.rows.map(mapCard);
}

export async function insertCard(title: string, ownerId: string): Promise<Card> {
  const result = await pool.query(
    `INSERT INTO cards (title, owner_id)
     VALUES ($1, $2)
     RETURNING *`,
    [title, ownerId]
  );

  return mapCard(result.rows[0]);
}

export async function updateCardDone(id: string, isDone: boolean): Promise<Card | null> {
  const result = await pool.query(
    `UPDATE cards SET is_done = $1 WHERE id = $2 RETURNING *`,
    [isDone, id]
  );

  return result.rows.length ? mapCard(result.rows[0]) : null;
}

export async function removeCard(
  id: string,
  requesterId: string,
  role: string
): Promise<"ok" | "not-found" | "forbidden"> {
  const result = await pool.query(
    "SELECT owner_id FROM cards WHERE id = $1",
    [id]
  );

  if (result.rows.length === 0) return "not-found";

  if (String(result.rows[0].owner_id) !== requesterId && role !== "moderator") {
    return "forbidden";
  }

  await pool.query("DELETE FROM cards WHERE id = $1", [id]);
  return "ok";
}
