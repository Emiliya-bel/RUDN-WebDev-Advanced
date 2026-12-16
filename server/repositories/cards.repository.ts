import type { Card } from "../types/card.ts";
import { cards } from "../services/cards.service.ts";

export async function findAllCards(hideDone?: boolean): Promise<Card[]> {
  if (hideDone === true) {
    // Имитация SQL-запроса с WHERE и $1
    const sql = "SELECT * FROM cards WHERE is_done = $1";
    const params = [false];
    console.log("SQL:", sql, "Params:", params);
    return cards.filter((card) => card.isDone === params[0]);
  }

  // Без фильтра (WHERE не добавляется)
  const sql = "SELECT * FROM cards";
  console.log("SQL:", sql);
  return cards;
}