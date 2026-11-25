# lana-dana-jewelry-catalog — Новый Roadmap (v2)

Актуализирован по итогам финального ревью. Валидация ответа API и фильтрация `isActive !== false` в `update.js` выполнены.

---

## Фаза 1: Миграция URL на Yandex Object Storage (P0)

- [ ] После запуска `migrate-imgbb-to-s3.js --apply` в `ld-ru-backend` выполнить `sync.yml` (`workflow_dispatch`) и убедиться, что все 31 ссылка `i.ibb.co` в `products.json` заменены на `storage.yandexcloud.net/lana-dana-media/...`.

## Фаза 2: Проверка и Автотесты (P2)

- [ ] Добавить проверку в `update.js` или CI на отсутствие legacy-доменов (`i.ibb.co`) и юнит-тест `update.test.js` на `node --test`.
