# Report: server-side-filter

## Что сделано
- Добавлен middleware `validateHideDone` (400 при невалидном значении).
- Репозиторий `findAllCards(hideDone)` формирует SQL с `WHERE is_done = $1` только при включённом фильтре.
- Сервис, контроллер и роутер обновлены для передачи `hideDone`.
- Клиент передаёт `hideDone` в `fetchCards`, использует его в зависимостях `useEffect`.
- Клиентская фильтрация в `BoardColumn` убрана.

## Проверено
- GET /cards → все карточки
- GET /cards?hideDone=true → только невыполненные
- GET /cards?hideDone=abc → 400
- При всех выполненных и включённом фильтре → 200, []
- В сервисе/контроллере нет `SELECT`, SQL только в `repositories/`