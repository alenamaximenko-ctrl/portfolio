import { useMuseumText } from "@/i18n/museum";
import { useState, useRef, ReactNode } from "react";
import { createPortal } from "react-dom";
import { useQuery } from "@tanstack/react-query";
import { loadPages } from "@/lib/content";

function findFirstImage(blocks: any[]): string | null {
  if (!Array.isArray(blocks)) return null;
  for (const b of blocks) {
    if (b?.type === "image") {
      const src = b.image?.file?.url || b.image?.external?.url || b.image?.url;
      if (src) return src;
    }
    const nested = findFirstImage(b?.children || []);
    if (nested) return nested;
  }
  return null;
}

interface Props {
  pageId: string;
  children: ReactNode;
  className?: string;
}

/** Оборачивает внутреннюю ссылку и показывает мини-превью страницы при наведении */
export default function PageHoverPreview({ pageId, children, className }: Props) {
  const t = useMuseumText();
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const timer = useRef<number | null>(null);

  const { data: allPages } = useQuery({
    queryKey: ["notion-pages"],
    queryFn: async () => {
      return loadPages();
    },
    staleTime: 5 * 60 * 1000,
  });

  const page = allPages?.find((p: any) => p.page_id.replace(/-/g, "") === pageId);
  const image = page ? findFirstImage((page.content_json as any[]) || []) : null;

  const show = (e: React.MouseEvent) => {
    setPos({ x: e.clientX, y: e.clientY });
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setVisible(true), 180);
  };

  const hide = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setVisible(false);
  };

  const move = (e: React.MouseEvent) => {
    if (visible) setPos({ x: e.clientX, y: e.clientY });
  };

  const left = Math.min(Math.max(pos.x + 14, 8), window.innerWidth - 266);
  const top = Math.min(Math.max(pos.y + 16, 8), window.innerHeight - 166);

  return (
    <span
      className={className}
      onMouseEnter={show}
      onMouseMove={move}
      onMouseLeave={hide}
      style={{ display: "contents" }}
    >
      {children}
      {visible && page &&
        createPortal(
          <div className="page-hover-preview" style={{ left, top }}>
            {image ? (
              <img src={image} alt="" className="page-hover-preview__img" loading="lazy" />
            ) : (
              <div className="page-hover-preview__placeholder">📄</div>
            )}
            <div className="page-hover-preview__title">{t(page.title || "Страница")}</div>
          </div>,
          document.body
        )}
    </span>
  );
}
