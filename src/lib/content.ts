// Контент сайта (тексты кейсов из Notion), сохранённый прямо в проекте.
// Раньше он загружался из базы данных Lovable Cloud — теперь сайт ни от чего не зависит.
import pages from "@/data/notion_cache.json";

export type NotionPageRow = {
  id?: string;
  page_id: string;
  parent_page_id: string | null;
  title: string | null;
  content_json: unknown;
  icon?: unknown;
  last_synced?: string;
};

export async function loadPages(): Promise<NotionPageRow[]> {
  return pages as NotionPageRow[];
}
