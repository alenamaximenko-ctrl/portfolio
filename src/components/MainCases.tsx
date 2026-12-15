import { Link } from "react-router-dom";
import vicvCover2 from "@/assets/vicv/cover-2.png.asset.json";
import { useLang } from "@/i18n/lang";
import { useState } from "react";
import { HOME_CARDS, type HomeCardCopy } from "@/i18n/home";
import { ExperimentModal, experiments, type Experiment } from "@/components/Experiments";

interface Block {
  id: string;
  type: string;
  [k: string]: any;
}

export interface MainCase {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  href: string;
  tags: string[];
}

/**
 * Tags shown on the main cases on the home page.
 * Keyed by a substring of the case title.
 */
const CASE_TAGS: { match: string; tags: string[] }[] = [
  {
    match: "улететь",
    tags: ["UX", "Research", "JTBD", "Прототипирование", "Тестирование"],
  },
  {
    match: "музе",
    tags: ["UX", "UI", "Mobile", "Концепт"],
  },
];

function tagsForTitle(title: string): string[] {
  const lower = title.toLowerCase();
  const found = CASE_TAGS.find((c) => lower.includes(c.match));
  return found?.tags ?? [];
}

/**
 * Detect main case groups in the root page content.
 * Each case is a sequence: heading_2 + paragraph (with link href) + image.
 * Optionally followed by an empty paragraph (spacer).
 */
export function extractMainCases(blocks: Block[]): {
  cases: MainCase[];
  caseBlockIds: Set<string>;
} {
  const cases: MainCase[] = [];
  const ids = new Set<string>();
  if (!Array.isArray(blocks)) return { cases, caseBlockIds: ids };

  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b?.type !== "heading_2") continue;
    const next = blocks[i + 1];
    const next2 = blocks[i + 2];
    if (next?.type !== "paragraph" || next2?.type !== "image") continue;

    const rt = next.paragraph?.rich_text || [];
    const href = rt.find((t: any) => t.href)?.href as string | undefined;
    if (!href) continue;

    const title = (b.heading_2?.rich_text || [])
      .map((t: any) => t.plain_text)
      .join("");
    const description = rt.map((t: any) => t.plain_text).join("").trim();
    const imgSrc =
      next2.image?.type === "file"
        ? next2.image.file?.url
        : next2.image?.external?.url;

    const pageId = href.replace(/^\//, "").split(/[?#]/)[0].replace(/-/g, "");

    cases.push({
      id: b.id,
      title,
      description,
      imageUrl: imgSrc,
      href: pageId ? `/page/${pageId}` : href,
      tags: tagsForTitle(title),
    });
    ids.add(b.id);
    ids.add(next.id);
    ids.add(next2.id);

    const next3 = blocks[i + 3];
    if (
      next3?.type === "paragraph" &&
      !(next3.paragraph?.rich_text?.length)
    ) {
      ids.add(next3.id);
      i += 3;
    } else {
      i += 2;
    }
  }

  return { cases, caseBlockIds: ids };
}

const VICV_CASE: MainCase = {
  id: "vicv",
  title: "ViCV: работа в\u00a0HoReCa без\u00a0резюме",
  description:
    "UX-аудит и\u00a0редизайн онбординга приложения для\u00a0поиска работы и\u00a0найма персонала в\u00a0ресторанах, кафе и\u00a0отелях Европы.",
  imageUrl: vicvCover2.url,
  href: "/case/vicv",
  tags: ["UX", "Research", "Онбординг", "Mobile", "AI"],
};

type OrderedItem =
  | { kind: "case"; value: MainCase; cardKey: string }
  | { kind: "experiment"; value: Experiment; cardKey: string };

/** Card copy: curated dictionary first, source content as fallback. */
function copyFor(
  cardKey: string,
  fallback: HomeCardCopy,
  lang: "ru" | "en"
): HomeCardCopy {
  const entry = HOME_CARDS[cardKey];
  if (!entry) return fallback;
  return lang === "en" ? entry.en : entry.ru;
}

function CardText({ copy }: { copy: HomeCardCopy }) {
  return (
    <div className="main-case__text">
      <div className="home-card__tags">
        {copy.tags.map((tag, i) => (
          <span
            key={tag}
            className={
              i === 0 ? "home-card__tag home-card__tag--company" : "home-card__tag"
            }
          >
            {tag}
          </span>
        ))}
      </div>
      <h2 className="main-case__title">{copy.title}</h2>
      <p className="main-case__desc">{copy.description}</p>
    </div>
  );
}

export default function MainCases({
  cases,
}: {
  cases: MainCase[];
  heading?: string;
}) {
  const { lang } = useLang();
  const [openExperiment, setOpenExperiment] = useState<Experiment | null>(null);
  const aviasales = cases.find((item) => item.title.toLowerCase().includes("улететь"));
  const museum = cases.find((item) => item.title.toLowerCase().includes("музе"));
  const ozon = experiments.find((item) => item.slug === "ozon-buyer-portrait");
  const desktop = experiments.find((item) => item.slug === "samozanyatiy-desktop");
  const hypotheses = experiments.find((item) => item.slug === "credit-calc");
  const orderedItems: OrderedItem[] = [
    { kind: "case", value: VICV_CASE, cardKey: "vicv" },
    ...(ozon ? [{ kind: "experiment" as const, value: ozon, cardKey: ozon.slug }] : []),
    ...(desktop ? [{ kind: "experiment" as const, value: desktop, cardKey: desktop.slug }] : []),
    ...(aviasales ? [{ kind: "case" as const, value: aviasales, cardKey: "aviasales" }] : []),
    ...(museum ? [{ kind: "case" as const, value: museum, cardKey: "museum" }] : []),
    ...(hypotheses ? [{ kind: "experiment" as const, value: hypotheses, cardKey: hypotheses.slug }] : []),
  ];
  return (
    <section className="main-cases">
      <div className="main-cases__track">
        {orderedItems.map((item) => {
          if (item.kind === "experiment") {
            const e = item.value;
            const copy = copyFor(
              item.cardKey,
              { tags: e.tags, title: e.title, description: e.caption },
              lang
            );
            if (e.page) {
              return (
                <Link to={e.page} key={e.slug} className="main-case experiments__card">
                  <div className="main-case__image experiments__cover">
                    <img src={e.cover ?? e.images[0]} alt={copy.title} loading="lazy" className="experiments__img experiments__img--base" />
                    {e.hover && <img src={e.hover} alt="" aria-hidden="true" loading="lazy" className="experiments__img experiments__img--hover" />}
                  </div>
                  <CardText copy={copy} />
                </Link>
              );
            }
            return (
              <button
                key={e.slug}
                type="button"
                className="main-case experiments__card"
                onClick={() => setOpenExperiment(e)}
              >
                <div className="main-case__image experiments__cover">
                  <img
                    src={e.cover ?? e.images[0]}
                    alt={copy.title}
                    loading="lazy"
                    className="experiments__img experiments__img--base"
                  />
                  {e.hover && (
                    <img
                      src={e.hover}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="experiments__img experiments__img--hover"
                    />
                  )}
                </div>
                <CardText copy={copy} />
              </button>
            );
          }
          const c = item.value;
          const copy = copyFor(
            item.cardKey,
            { tags: c.tags, title: c.title, description: c.description },
            lang
          );
          return (
            <Link to={c.href} key={c.id} className="main-case">
              <div className="main-case__image">
                <img src={c.imageUrl} alt={copy.title} loading="lazy" />
              </div>
              <CardText copy={copy} />
            </Link>
          );
        })}
      </div>
      {openExperiment && (
        <ExperimentModal
          experiment={openExperiment}
          onClose={() => setOpenExperiment(null)}
        />
      )}
    </section>
  );
}
