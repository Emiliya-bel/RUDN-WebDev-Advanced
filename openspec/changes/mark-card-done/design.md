# Дизайн решения

Мы разложим код по слоям, как требует лекция 4.

1. **Middleware (`server/middleware/validateIsDone.ts`)**
   Проверяет `req.body.isDone`. Если это не boolean — возвращает `400`. Контроллер об этой проверке не знает.

2. **Service (`server/services/cards.service.ts`)**
   Функция `updateDone(id, isDone)`. Ищет карточку. Если нет — возвращает `null`. Если есть — меняет `isDone` и возвращает карточку. (Без `req` и `res`!).

3. **Controller (`server/controllers/cards.controller.ts`)**
   Функция `updateDone`. Достает `id` из `req.params` и `isDone` из `req.body`. Если сервис вернул `null` — отвечает `404`. Иначе — `200` и карточку.

4. **Route (`server/routes/cards.routes.ts`)**
   Создаем роутер. Выносим туда все пути (`/`, `/:id`). В `index.ts` подключаем через `app.use("/cards", cardsRouter)`.