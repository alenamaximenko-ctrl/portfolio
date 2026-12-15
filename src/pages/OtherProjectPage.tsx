import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { otherProjects } from "@/data/otherProjects";

function ProjectFooter({ behanceUrl }: { behanceUrl?: string }) {
  if (!behanceUrl) return null;
  return (
    <div className="other-project-page__footer">
      <a
        className="other-project-page__behance"
        href={behanceUrl}
        target="_blank"
        rel="noreferrer"
      >
        Открыть на Behance ↗
      </a>
    </div>
  );
}

export default function OtherProjectPage() {
  const { slug, subSlug } = useParams();
  const project = otherProjects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug, subSlug]);
  if (!project) {
    return (
      <div className="notion-page">
        <Link to="/" className="notion-back-link">← На главную</Link>
        <p className="notion-empty">Проект не найден.</p>
      </div>
    );
  }

  // ===== HUB sub-page (e.g. /projects/annual-reports-giants/gazprom) =====
  if (subSlug && project.hub) {
    const sub = project.hub.subProjects.find((s) => s.slug === subSlug);
    if (!sub) {
      return (
        <div className="notion-page">
          <Link to={`/projects/${project.slug}`} className="notion-back-link">
            ← К отчётам
          </Link>
          <p className="notion-empty">Отчёт не найден.</p>
        </div>
      );
    }

    const others = project.hub.subProjects.filter((s) => s.slug !== subSlug);

    return (
      <div className="other-project-page">
        <div className="other-project-page__head">
          <nav className="other-project-page__breadcrumbs">
            <Link to="/">Главная</Link>
            <span> / </span>
            <Link to={`/projects/${project.slug}`}>{project.title}</Link>
            <span> / </span>
            <span>{sub.title}</span>
          </nav>
          <h1 className="other-project-page__title">{sub.title}</h1>
          <p className="other-project-page__client">Годовой отчёт</p>
        </div>

        <div className="other-project-page__longread">
          {sub.images.map((src, i) => (
            <img key={src} src={src} alt={`${sub.title} — ${i + 1}`} loading="lazy" />
          ))}
        </div>

        <div className="other-project-page__nav">
          <h3 className="other-project-page__nav-title">Другие отчёты</h3>
          <div className="other-project-page__nav-grid">
            {others.map((s) => (
              <Link
                key={s.slug}
                to={`/projects/${project.slug}/${s.slug}`}
                className="other-projects__card"
              >
                <div className="other-projects__cover">
                  <img src={s.cover ?? s.images[0]} alt={s.title} loading="lazy" />
                </div>
                <h3 className="other-projects__card-title">{s.title}</h3>
              </Link>
            ))}
          </div>
        </div>

        <ProjectFooter behanceUrl={project.behanceUrl} />
      </div>
    );
  }

  // ===== HUB landing page =====
  if (project.hub) {
    return (
      <div className="other-project-page">
        <div className="other-project-page__head">
          <Link to="/" className="notion-back-link">← На главную</Link>
          <h1 className="other-project-page__title">{project.title}</h1>
          <p className="other-project-page__client">{project.client}</p>
          <div className="other-projects__tags">
            {project.tags.map((t) => (
              <span key={t} className="other-projects__tag">#{t}</span>
            ))}
          </div>
          <p className="other-project-page__role">
            Моя роль: арт-директор, аналитик и дизайнер визуализации данных
          </p>
          <p className="other-project-page__description">{project.description}</p>
        </div>

        {project.hub.headerImage && (
          <div className="other-project-page__hub-header">
            <img src={project.hub.headerImage} alt={project.title} loading="lazy" />
          </div>
        )}

        <div className="other-project-page__nav">
          <h3 className="other-project-page__nav-title">Отчёты</h3>
          <div className="other-project-page__nav-grid">
            {project.hub.subProjects.map((s) => (
              <Link
                key={s.slug}
                to={`/projects/${project.slug}/${s.slug}`}
                className="other-projects__card"
              >
                <div className="other-projects__cover">
                  <img src={s.cover ?? s.images[0]} alt={s.title} loading="lazy" />
                </div>
                <h3 className="other-projects__card-title">{s.title}</h3>
              </Link>
            ))}
          </div>
        </div>

        <ProjectFooter behanceUrl={project.behanceUrl} />
      </div>
    );
  }

  // ===== Regular project longread =====
  const isLightGray = project.slug === "vk-annual-report";
  return (
    <div className={`other-project-page${isLightGray ? " other-project-page--gray" : ""}`}>

      <div className="other-project-page__head">
        <Link to="/" className="notion-back-link">← На главную</Link>
        <h1 className="other-project-page__title">{project.title}</h1>
        <p className="other-project-page__client">{project.client}</p>
        <div className="other-projects__tags">
          {project.tags.map((t) => (
            <span key={t} className="other-projects__tag">#{t}</span>
          ))}
        </div>
        <p className="other-project-page__role">
          Моя роль: арт-директор, аналитик и дизайнер визуализации данных
        </p>
        <p className="other-project-page__description">{project.description}</p>
      </div>

      <div className="other-project-page__longread">
        {project.images.map((src, i) => (
          <img key={src} src={src} alt={`${project.title} — ${i + 1}`} loading="lazy" />
        ))}
      </div>

      <ProjectFooter behanceUrl={project.behanceUrl} />
    </div>
  );
}
