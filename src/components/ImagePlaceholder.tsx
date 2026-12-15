interface ImagePlaceholderProps {
  id: string;
  description: string;
  caption?: string;
  /** CDN URL of the supplied image; when absent the temporary slot is shown. */
  src?: string;
}

/** Temporary image slots; replaced by an uncropped image once supplied. */
export default function ImagePlaceholder({ id, description, caption, src }: ImagePlaceholderProps) {
  return (
    <figure className={`ozon-image ozon-image--${id.toLowerCase()}`}>
      {src ? (
        <img className="ozon-image__img" src={src} alt={description} />
      ) : (
        <div className="ozon-image__placeholder" data-image-id={id}>
          <span className="ozon-image__id">{id}</span>
          {id === "IMG-06" && <span className="ozon-image__status">Следующая доработка</span>}
          <p>{description}</p>
          {id === "IMG-05" && (
            <div className="ozon-image__mobile-pair" aria-hidden="true">
              <span>Обзор сегмента</span><span>Раскрытый средний чек</span>
            </div>
          )}
        </div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
