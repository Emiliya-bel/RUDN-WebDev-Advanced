import type { Card } from "../types/card.ts";
import type { User } from "../types/user.ts";

export type StoredUser = User & { password: string };

export let cards: Card[] = [
  { id: "1", title: "Карточка Анны", isUrgent: false, isDone: false, ownerId: "1" },
  { id: "2", title: "Вторая карточка", isUrgent: false, isDone: false, ownerId: "1" },
  { id: "3", title: "Карточка Бориса", isUrgent: false, isDone: false, ownerId: "2" },
];

export let users: StoredUser[] = [
  { id: "1", email: "anna@example.com", password: "qwerty123", role: "user" },
  { id: "2", email: "boris@example.com", password: "qwerty123", role: "moderator" },
];

export function resetStore() {
  cards = [
    { id: "1", title: "Карточка Анны", isUrgent: false, isDone: false, ownerId: "1" },
    { id: "2", title: "Вторая карточка", isUrgent: false, isDone: false, ownerId: "1" },
    { id: "3", title: "Карточка Бориса", isUrgent: false, isDone: false, ownerId: "2" },
  ];
  users = [
    { id: "1", email: "anna@example.com", password: "qwerty123", role: "user" },
    { id: "2", email: "boris@example.com", password: "qwerty123", role: "moderator" },
  ];
}