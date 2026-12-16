# Report: mark-card-done

## Что сделано
- Middleware validateIsDone — проверка isDone на boolean (400)
- Сервис updateDone(id, isDone) — обновляет поле, возвращает null если карточки нет
- Контроллер updateDone — 404 если сервис вернул null
- Маршрут PATCH /cards/:id
- Клиент: элемент управления для переключения isDone

## Проверено
- 200 при валидном запросе
- 400 при невалидном isDone
- 404 при несуществующей карточке
- В cards.service.ts нет req, res, status
