import { useCallback, useEffect, useState } from "react";

/**
 * Click-to-zoom lightbox for images inside a container (default: museum scenarios).
 * Arrow Left/Right switch between images, Esc closes.
 */
export default function ImageLightbox({
  scopeSelector = ".museum-scenarios",
}: {
  scopeSelector?: string;
}) {
  const [images, setImages] = useState<string[]>([]);
  const [index, setIndex] = useState<number | null>(null);

  const collect = useCallback(() => {
    const scope = document.querySelector(scopeSelector);
    if (!scope) return [] as HTMLImageElement[];
    return Array.from(scope.querySelectorAll<HTMLImageElement>("img")).filter(
      (img) => !img.closest(".museum-scenario-card") && !img.closest(".img-lightbox")
    );
  }, [scopeSelector]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || target.tagName !== "IMG") return;
      if (target.closest(".img-lightbox")) return;
      const scope = document.querySelector(scopeSelector);
      if (!scope || !scope.contains(target)) return;
      const list = collect();
      const i = list.indexOf(target as HTMLImageElement);
      if (i === -1) return;
      e.preventDefault();
      e.stopPropagation();
      setImages(list.map((img) => img.currentSrc || img.src));
      setIndex(i);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [collect, scopeSelector]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight")
        setIndex((v) => (v === null ? v : (v + 1) % images.length));
      if (e.key === "ArrowLeft")
        setIndex((v) => (v === null ? v : (v - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [index, images.length]);

  if (index === null || !images[index]) return null;

  return (
    <div className="img-lightbox" onClick={() => setIndex(null)}>
      <button
        type="button"
        className="img-lightbox__nav img-lightbox__nav--prev"
        aria-label="Предыдущее изображение"
        onClick={(e) => {
          e.stopPropagation();
          setIndex((v) => (v === null ? v : (v - 1 + images.length) % images.length));
        }}
      >
        ‹
      </button>
      <img
        src={images[index]}
        alt=""
        className="img-lightbox__img"
        onClick={(e) => e.stopPropagation()}
      />
      <button
        type="button"
        className="img-lightbox__nav img-lightbox__nav--next"
        aria-label="Следующее изображение"
        onClick={(e) => {
          e.stopPropagation();
          setIndex((v) => (v === null ? v : (v + 1) % images.length));
        }}
      >
        ›
      </button>
      <button
        type="button"
        className="img-lightbox__close"
        aria-label="Закрыть"
        onClick={() => setIndex(null)}
      >
        ×
      </button>
    </div>
  );
}
