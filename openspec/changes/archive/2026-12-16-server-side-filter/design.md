# Design: server-side-filter

## Решение: параметр hideDone в query-строке

### Обоснование
- GET с query-параметром — стандартный способ фильтрации.
- Значения: `true` (скрыть выполненные), `false` или отсутствие параметра (показать все).
- Если параметра нет — условие WHERE не добавляется (критерий 7).

### Проверка
Middleware `validateHideDone`: если параметр передан, но не "true" и не "false" → 400.

### SQL
Через параметризацию `$1` (критерий 6):
- при `hideDone === true`: `SELECT ... FROM cards WHERE is_done = $1` с `[false]`
- иначе: `SELECT ... FROM cards` (без WHERE)

### Слои
1. Middleware: `validateHideDone`
2. Контроллер: читает `req.query.hideDone`, передаёт в сервис
3. Сервис/репозиторий: формирует SQL с `$1` или без WHERE
4. Клиент: `hideDone` в `fetchCards` и в зависимостях `useEffect`