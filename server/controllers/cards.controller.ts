import type { Request, Response } from "express";
import * as cardsService from "../services/cards.service.ts";

export async function updateDone(req: Request, res: Response) {
  const id = req.params.id as string;
  const { isDone } = req.body;
  
  const card = await cardsService.updateDone(id, isDone);
  
  if (!card) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }
  
  res.json(card);
}