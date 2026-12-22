
import type { Card } from "../types/card.ts";
import * as cardsRepository from "../repositories/cards.repository.ts";

export async function getAllCards(hideDone?: boolean): Promise<Card[]> {
  return cardsRepository.findAllCards(hideDone);
}

export async function createCard(title: string, ownerId: string): Promise<Card> {
  return cardsRepository.insertCard(title, ownerId);
}

export async function updateDone(
  id: string,
  isDone: boolean
): Promise<Card | null> {
  return cardsRepository.updateCardDone(id, isDone);
}

export async function deleteCard(
  id: string,
  requesterId: string,
  role: string
): Promise<"ok" | "not-found" | "forbidden"> {
  return cardsRepository.removeCard(id, requesterId, role);
}
