# lana-dana-jewelry-catalog — Agent Rules

Правила работы с репозиторием статического каталога **Lana & Dana** (`products.json`, `update.js`, `.github/workflows/sync.yml`).

## Назначение и ограничения

- `products.json` генерируется автоматически скриптом `update.js` из `YANDEX_API_URL?action=getProducts` по триггеру `repository_dispatch` (`refresh_data`) или `workflow_dispatch`.
- **Не редактировать `products.json` вручную для постоянных изменений**, если они не синхронизированы с YDB в `ld-ru-backend` — иначе следующий запуск `sync.yml` перезапишет файл данными из YDB.
- **Политика изображений**: целевой домен — Yandex Object Storage (`https://storage.yandexcloud.net/lana-dana-media/...`). Ссылки на `i.ibb.co` являются устаревшими и подлежат миграции.
- **Язык и Zero-Emoji Policy**: документация и коммиты (кроме автокоммитов workflow) — на русском языке без эмодзи, совершенным обезличенным глаголом.
