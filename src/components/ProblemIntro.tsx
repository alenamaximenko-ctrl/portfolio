import { useMuseumText } from "@/i18n/museum";
import NotionRenderer from "@/components/NotionRenderer";

interface Props {
  blocks: any[];
  pages: Record<string, { title: string; blocks: any[]; icon?: any }>;
  onOpenPage?: (pageId: string) => void;
}

export const PROBLEM_ID = "2e0d71bd-b1e0-801b-985b-dd3201d07141";
export const TASK_ID = "2e0d71bd-b1e0-8054-8545-c165e1a6db74";
export const GOAL_ID = "2e0d71bd-b1e0-800a-84ab-c485314db453";
export const METRICS_ID = "2e0d71bd-b1e0-804f-b517-d020e6489de8";

/** Блоки, которые заменяет эта секция */
export const PROBLEM_BLOCK_IDS = [PROBLEM_ID, TASK_ID, GOAL_ID, METRICS_ID];

const METRICS = [
  {
    title: "Вовлечённость",
    sub: "Search Engagement",
    text: "Рост времени сессии и глубины взаимодействия. С помощью бесконечной ленты мы вовлекаем сомневающихся пользователей в воронку и снижаем показатель отказов.",
  },
  {
    title: "Конверсия в покупку",
    sub: "Conversion to Booking",
    text: "Плавный переход от абстрактного вдохновения к планированию. Комплексный расчет поездки (билеты + отели) и готовые подсказки позволяют пользователям больше не нужно уходить на сторону и растят конверсию в бронирование.",
  },
  {
    title: "Удержание",
    sub: "Retention",
    text: "Повышение долгосрочного удержания благодаря функции сохранения идеи поездки.\u00a0",
  },
];

export function MetricsSection() {
  const t = useMuseumText();
  return (
    <section className="problem-intro__metrics problem-intro__metrics--full">
      <h2 className="notion-h1 problem-intro__metrics-title">{t("Метрики и влияние на бизнес")}</h2>
      <div className="problem-intro__metrics-grid">
        {METRICS.map((m) => (
          <div className="problem-intro__metric" key={m.title}>
            <div className="problem-intro__metric-title">{t(m.title)}</div>
            <div className="problem-intro__metric-sub">{m.sub}</div>
            <p className="problem-intro__metric-text">{t(m.text)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ProblemIntro({ blocks, pages, onOpenPage }: Props) {
  const pick = (ids: string[]) =>
    ids.map((id) => blocks.find((b) => b.id === id)).filter(Boolean);

  return (
    <section className="problem-intro">
      <div className="problem-intro__text">
        <NotionRenderer blocks={pick([PROBLEM_ID])} pages={pages} onOpenPage={onOpenPage} />
      </div>

      <div className="problem-intro__task">
        <NotionRenderer blocks={pick([TASK_ID])} pages={pages} onOpenPage={onOpenPage} />
      </div>
    </section>
  );
}
