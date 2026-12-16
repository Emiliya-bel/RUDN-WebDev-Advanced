import type { Card } from "../types/card.ts";
import * as cardsRepository from "../repositories/cards.repository.ts";

// Оставляем массив для create/delete/update, чтобы не ломать остальное,
// но чтение теперь идёт через репозиторий с фильтром
export let cards: Card[] = [
  {
    id: "1",
    title: "Hello world",
    isUrgent: false,
    isDone: false,
  },
];

export async function getAllCards(hideDone?: boolean): Promise<Card[]> {
  return cardsRepository.findAllCards(hideDone);
}

export function createCard(title: string) {
  const newCard: Card = {
    id: String(cards.length + 1),
    title,
    isDone: false,
    isUrgent: false,
  };

  cards.push(newCard);
  return newCard;
}

export function deleteCard(id: string) {
  const newCards = cards.filter((card) => card.id !== id);
  const isDeleted = newCards.length !== cards.length;
  cards = newCards;
  return isDeleted;
}

export async function updateDone(id: string, isDone: boolean): Promise<Card | null> {
  const card = cards.find((c) => c.id === id);
  if (!card) {
    return null;
  }
  card.isDone = isDone;
  return card;
}