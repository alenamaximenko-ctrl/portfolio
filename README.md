# Портфолио Алёны Максименко

Сайт-портфолио (React + Vite + Tailwind). Перенесён из Lovable в декабре 2026 года:
все картинки, видео и тексты кейсов теперь лежат прямо в проекте и ни от каких
внешних сервисов не зависят.

## Где что лежит
- `src/pages`, `src/components` — страницы и блоки сайта
- `src/data/notion_cache.json` — тексты кейсов (бывшие страницы Notion)
- `public/media` — картинки и видео
- `scripts/migrate-from-lovable.py` — скрипт, которым делался перенос (больше не нужен)

## Запуск у себя
```
npm install
npm run dev      # http://localhost:8080
npm run build    # готовый сайт в папке dist
```
