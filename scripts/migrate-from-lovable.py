#!/usr/bin/env python3
"""
Один раз переносит всё содержимое сайта из Lovable в сам проект:
  1. картинки/видео из src/assets/**/*.asset.json  -> public/media/...
  2. тексты кейсов из базы Lovable Cloud (notion_cache) -> src/data/notion_cache.json
  3. файлы из хранилища базы (notion-assets)          -> public/media/notion/...
Запуск из корня проекта:  python3 scripts/migrate-from-lovable.py
"""
import json, os, re, ssl, sys, urllib.request, urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LOVABLE_BASE = "https://alenamaksimenko.lovable.app"
SUPA_URL = "https://slypljwulxzjwnnothzh.supabase.co"
STORAGE_PREFIX = SUPA_URL + "/storage/v1/object/public/notion-assets/"

ctx = ssl.create_default_context(cafile=os.environ.get("SSL_CERT_FILE") or None)

def env_key():
    for line in (ROOT / ".env").read_text().splitlines():
        if line.startswith("VITE_SUPABASE_PUBLISHABLE_KEY="):
            return line.split("=", 1)[1].strip().strip('"')
    sys.exit("нет ключа в .env")

def fetch(url, headers=None):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0", **(headers or {})})
    with urllib.request.urlopen(req, context=ctx, timeout=120) as r:
        return r.read()

def save(url, dest: Path):
    if dest.exists() and dest.stat().st_size > 0:
        return True
    dest.parent.mkdir(parents=True, exist_ok=True)
    try:
        data = fetch(url)
    except Exception as e:
        print(f"  ! не скачалось: {url} ({e})")
        return False
    dest.write_bytes(data)
    return True

failed = 0

# 1. Файлы Lovable
assets = sorted((ROOT / "src/assets").rglob("*.asset.json"))
print(f"Файлов Lovable: {len(assets)}")
for p in assets:
    meta = json.loads(p.read_text())
    url = meta["url"]
    if url.startswith("/media/"):
        continue  # уже перенесён
    rel = p.relative_to(ROOT / "src/assets").as_posix()[: -len(".asset.json")]
    local = "/media/" + rel
    if save(LOVABLE_BASE + url, ROOT / "public" / local.lstrip("/")):
        meta["lovable_url"] = url
        meta["url"] = local
        p.write_text(json.dumps(meta, ensure_ascii=False, indent=2) + "\n")
    else:
        failed += 1

# 2. Тексты из базы
key = env_key()
rows = json.loads(fetch(SUPA_URL + "/rest/v1/notion_cache?select=*&order=page_id",
                        {"apikey": key, "Authorization": "Bearer " + key}))
print(f"Страниц из базы: {len(rows)}")
text = json.dumps(rows, ensure_ascii=False, indent=1)

# 3. Файлы из хранилища базы (в текстах и в коде)
code_files = [f for f in (ROOT / "src").rglob("*.ts*")]
urls = set(re.findall(re.escape(STORAGE_PREFIX) + r'[^"\'\s\\)`]+', text))
for f in code_files:
    urls |= set(re.findall(re.escape(STORAGE_PREFIX) + r'[^"\'\s\\)`]+', f.read_text()))
print(f"Файлов из хранилища: {len(urls)}")
mapping = {}
for u in sorted(urls):
    rel = urllib.parse.unquote(u[len(STORAGE_PREFIX):].split("?")[0])
    local = "/media/notion/" + rel
    if save(u, ROOT / "public" / local.lstrip("/")):
        mapping[u] = local
    else:
        failed += 1
for u in sorted(mapping, key=len, reverse=True):
    text = text.replace(u, mapping[u])
for f in code_files:
    s = f.read_text(); s2 = s
    for u in sorted(mapping, key=len, reverse=True):
        s2 = s2.replace(u, mapping[u])
    if s2 != s:
        f.write_text(s2)
(ROOT / "src/data/notion_cache.json").write_text(text + "\n")

# Что ещё ссылается наружу (например, временные ссылки Notion)
others = sorted(set(re.findall(r'https?://[^"\'\s\\)`]+', text)))
ext = [u for u in others if any(h in u for h in ("amazonaws.com", "notion.so", "supabase.co", "lovable"))]
print(f"Осталось внешних файловых ссылок в текстах: {len(ext)}")
for u in ext[:30]:
    print("  ", u[:140])
print("Ошибок скачивания:", failed)
