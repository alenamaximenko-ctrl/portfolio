import { useEffect, useRef } from "react";

export type ZoomItem = { src: string; caption?: string };

/**
 * Полноэкранный просмотр: показывает всю ленту изображений,
 * скроллит к выбранному и позволяет листать вбок (мышью/стрелками).
 */
export default function VicvZoom({
  items,
  index,
  fit,
  onIndexChange,
  onClose,
}: {
  items: ZoomItem[] | null;
  index: number;
  fit?: boolean;
  onIndexChange: (i: number) => void;
  onClose: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const open = !!items && items.length > 0;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const next =
          e.key === "ArrowRight"
            ? Math.min(index + 1, (items?.length ?? 1) - 1)
            : Math.max(index - 1, 0);
        onIndexChange(next);
        itemRefs.current[next]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, index, items, onClose, onIndexChange]);

  // Центрируем только при открытии и при листании стрелками — без «доводки» на скролле/клике
  const didInit = useRef(false);
  useEffect(() => {
    if (!open) {
      didInit.current = false;
      return;
    }
    if (didInit.current) return;
    didInit.current = true;
    const el = itemRefs.current[index];
    el?.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
  }, [open, index]);

  if (!open || !items) return null;

  return (
    <div className={`vicv-zoom${fit ? " vicv-zoom--fit" : ""}`} onClick={onClose}>
      <button type="button" className="vicv-zoom__close" aria-label="Закрыть" onClick={onClose}>
        ×
      </button>
      <div className="vicv-zoom__scroll" ref={scrollRef} onClick={(e) => e.stopPropagation()}>
        {items.map((item, i) => (
          <div
            key={item.src + i}
            className={`vicv-zoom__item${i === index ? " is-active" : ""}`}
            ref={(el) => (itemRefs.current[i] = el)}
            onClick={() => onIndexChange(i)}
          >
            <img src={item.src} alt={item.caption || ""} className="vicv-zoom__img" />
          </div>
        ))}
      </div>
      {items[index]?.caption ? <div className="vicv-zoom__caption">{items[index].caption}</div> : null}
    </div>
  );
}
