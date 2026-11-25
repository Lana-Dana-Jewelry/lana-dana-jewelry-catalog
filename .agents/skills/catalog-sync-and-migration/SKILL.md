---
name: catalog-sync-and-migration
description: >-
  Use this skill when auditing `products.json`, updating `update.js`, or
  migrating legacy ImgBB (`i.ibb.co`) image URLs to Yandex Object Storage.
---

# Catalog Sync & ImgBB Migration (`lana-dana-jewelry-catalog`)

## Как работает синхронизация

1. `ld-ru-backend` или оператор запускает `repository_dispatch` (`refresh_data`) / `workflow_dispatch`.
2. `.github/workflows/sync.yml` запускает `node update.js` (Node 20) с `YANDEX_API_URL`.
3. `update.js` запрашивает `${YANDEX_API_URL}?action=getProducts`, сортирует по `createdAt` (новые первыми) и перезаписывает `products.json`.

## Правила безопасной работы

- Перед правкой `update.js` убедись, что пустой или ошибочный ответ от API не перезапишет валидный `products.json`.
- При миграции с `i.ibb.co` на `storage.yandexcloud.net/lana-dana-media/` изменения URL сначала вносятся в YDB (`ld-ru-backend`), а затем `products.json` перегенерируется через `update.js`.
- После синхронизации проверь `products.json` поиском по `i.ibb.co`, чтобы подтвердить отсутствие legacy-ссылок.
