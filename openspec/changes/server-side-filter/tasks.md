# Tasks: server-side-filter

- [x] 1.1 Middleware `validateHideDone`
- [x] 1.2 Репозиторий: `findAllCards(hideDone)` с WHERE через `$1`
- [x] 1.3 Сервис: `getAllCards(hideDone)`
- [x] 1.4 Контроллер: передать `req.query.hideDone`
- [x] 1.5 Роутер: middleware перед getAll
- [x] 1.6 `api/cards.ts`: передавать hideDone
- [x] 1.7 Убрать клиентскую фильтрацию в BoardColumn
- [x] 1.8 Проверить 200, 400, пустой массив, SQL без `${}`