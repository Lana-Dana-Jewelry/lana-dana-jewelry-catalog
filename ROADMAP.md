# lana-dana-jewelry-catalog — Roadmap Доработок

План сформирован по результатам аудита `lana-dana-jewelry-catalog` (`products.json`, `update.js`, `.github/workflows/sync.yml`).

---

## Этап 1. Миграция изображений с ImgBB на Yandex Object Storage (P1)

- [ ] **Аудит текущих 11 товаров (`products.json`)**: все `mainImage` и `gallery` ведут на `https://i.ibb.co/...`. Подготовить скрипт/процедуру переноса этих изображений в бакет `lana-dana-media` (`storage.yandexcloud.net`) с обновлением записей в YDB.
- [ ] **Повторная синхронизация**: после обновления YDB запустить `.github/workflows/sync.yml` (`workflow_dispatch`), чтобы `products.json` автоматически обновился на ссылки Yandex Object Storage.
- [ ] **Проверка на витрине**: убедиться, что `ld-ru-web` загружает все изображения с `storage.yandexcloud.net` без ошибок и без зависимости от `i.ibb.co`.

---

## Этап 2. Надёжность скрипта `update.js` (P2)

- [ ] **Валидация ответа API**: в `update.js` проверять `res.ok`, структуру массива `products` и наличие обязательных полей (`id`, `slug`, `name`, `price`, `mainImage`) перед перезаписью `products.json` (чтобы сбой Cloud Function не затёр рабочий каталог пустым массивом).
- [ ] **Фильтрация неактивных товаров**: убедиться совместно с `ld-ru-backend` (`getProducts`), что в публичный `products.json` попадают только активные товары (`is_active = true`).
- [ ] **Проверка на legacy URLs**: добавить предупреждение или проверку в CI, если в `products.json` появляются ссылки вне разрешённого хоста (`storage.yandexcloud.net`).
