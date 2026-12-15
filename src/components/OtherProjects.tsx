import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { otherProjects } from "@/data/otherProjects";
import { useLang } from "@/i18n/lang";
import { EN_OTHER_PROJECTS, EN_OTHER_PROJECTS_SECTION } from "@/i18n/home";

const ORDER = [
  // Видимые по умолчанию (первые три)
  "magnit-investor",
  "vk-annual-report",
  "moscow-urban-forum",
  // Раскрываются по кнопке «Показать ещё три»
  "annual-reports-giants",
  "big-book-infographics",
  "invest-spb",
];

const orderedProjects = [...otherProjects].sort(
  (a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug)
);

const VISIBLE_COUNT = 3;

export default function OtherProjects({ behanceHref }: { behanceHref?: string }) {
  const [expanded, setExpanded] = useState(false);

  const { lang } = useLang();
  const isEn = lang === "en";
  const loc = (p: (typeof orderedProjects)[number]) =>
    (isEn && EN_OTHER_PROJECTS[p.slug]) || {
      title: p.title,
      caption: p.caption,
      tags: p.tags,
    };

  const visible = orderedProjects.slice(0, VISIBLE_COUNT);
  const hidden = orderedProjects.slice(VISIBLE_COUNT);

  return (
    <section className="other-projects">
      <div className="other-projects__head">
        <h2 className="other-projects__title">
          {isEn ? EN_OTHER_PROJECTS_SECTION.title : "Проекты по визуализации данных"}
        </h2>
        {behanceHref && (
          <a
            className="other-projects__behance"
            href={behanceHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {isEn ? EN_OTHER_PROJECTS_SECTION.allOnBehance : "Все проекты на Behance"}
          </a>
        )}
      </div>
      <p className="other-projects__role">
        {isEn
          ? EN_OTHER_PROJECTS_SECTION.role
          : "Проекты, в которых я выступала как дизайнер, инфографер, аналитик или арт-директор."}
      </p>

      <div className="other-projects__grid">
        {visible.map((p) => {
          const t = loc(p);
          return (
          <Link
            key={p.slug}
            to={`/projects/${p.slug}`}
            className="other-projects__card"
          >
            <div className="other-projects__cover">
              <img src={p.cover} alt={t.title} loading="lazy" />
            </div>
            <h3 className="other-projects__card-title">{t.title}</h3>
            {t.caption && (
              <p className="other-projects__caption">{t.caption}</p>
            )}
            <div className="other-projects__tags">
              {t.tags.map((tag) => (
                <span key={tag} className="other-projects__tag">
                  #{tag}
                </span>
              ))}
            </div>
          </Link>
          );
        })}

        {hidden.map((p, i) => {
          const t = loc(p);
          return (
          <Link
            key={p.slug}
            to={`/projects/${p.slug}`}
            className="other-projects__card other-projects__card--extra"
            data-shown={expanded ? "true" : "false"}
            style={{ transitionDelay: expanded ? `${i * 60}ms` : "0ms" }}
            aria-hidden={!expanded}
            tabIndex={expanded ? 0 : -1}
          >
            <div className="other-projects__cover">
              <img src={p.cover} alt={t.title} loading="lazy" />
            </div>
            <h3 className="other-projects__card-title">{t.title}</h3>
            {t.caption && (
              <p className="other-projects__caption">{t.caption}</p>
            )}
            <div className="other-projects__tags">
              {t.tags.map((tag) => (
                <span key={tag} className="other-projects__tag">
                  #{tag}
                </span>
              ))}
            </div>
          </Link>
          );
        })}
      </div>

      <button
        type="button"
        className="other-projects__more"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
      >
        {expanded
          ? isEn
            ? EN_OTHER_PROJECTS_SECTION.less
            : "Свернуть"
          : isEn
            ? EN_OTHER_PROJECTS_SECTION.more
            : "Показать ещё три проекта"}
        <ChevronDown
          size={16}
          className="other-projects__more-icon"
          style={{
            transition: "transform 0.3s ease",
            transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </button>
    </section>
  );
}
