import type { Request, Response } from "express";
import * as cardsService from "../services/cards.service.ts";
import { currentUser } from "../middleware/requireAuth.ts";
import type { AuthedRequest } from "../middleware/requireAuth.ts";

export async function getAll(req: Request, res: Response) {
  const hideDone = req.query.hideDone === "true";
  const cards = await cardsService.getAllCards(hideDone);
  res.json(cards);
}

export async function create(req: AuthedRequest, res: Response) {
  const user = currentUser(req);
  const { title } = req.body || {};
  if (!title) {
    res.status(400).json({ error: "title обязателен" });
    return;
  }
  const card = await cardsService.createCard(title, user.sub);
  res.status(201).json(card);
}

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

export async function remove(req: AuthedRequest, res: Response) {
  const id = req.params.id as string;
  if (!/^\d+$/.test(id)) {
    res.status(400).json({ error: "Негодный id" });
    return;
  }
  const user = currentUser(req);
  const result = await cardsService.deleteCard(id, user.sub, user.role);

  if (result === "not-found") {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }
  if (result === "forbidden") {
    res.status(403).json({ error: "Нельзя удалить чужую карточку" });
    return;
  }
  res.status(204).end();
}