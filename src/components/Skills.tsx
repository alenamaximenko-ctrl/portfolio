import { useLang } from "@/i18n/lang";
import { EN_SKILLS } from "@/i18n/home";

const COLUMNS = [
  {
    title: "Hard Skills",
    subtitle: "Продуктовый UX/UI",
    items: [
      {
        term: "UX-проектирование",
        desc: "Разработка сценариев (User Flows) для сложных интерфейсов.",
      },
      {
        term: "UX-исследования",
        desc: "Глубинки, опросы, сегментация аудитории.",
      },
      {
        term: "Работа с данными",
        desc: "Формирование и валидация гипотез на основе метрик, анализ результатов тестов.",
      },
      {
        term: "Анализ аудитории",
        desc: "Роли и сценарии (JTBD).",
      },
      {
        term: "Английский язык и UX-writing",
        desc: "Проектирование интерфейсных текстов на русском и английском (B2+).",
      },
    ],
  },
  {
    title: "Soft Skills",
    subtitle: "Процессы и мышление",
    items: [
      {
        term: "Self-Management",
        desc: "Инициативность, автономность в ведении задач и контроль сроков.",
      },
      {
        term: "Продуктовый подход",
        desc: "Исследование потребностей пользователей и мирового опыта перед стартом.",
      },
      {
        term: "Работа в неопределённости",
        desc: "Быстрая адаптация к меняющимся вводным (опыт в стартапах).",
      },
      {
        term: "Синергия",
        desc: "Аргументированная защита решений и эффективная работа в кросс-функциональных командах.",
      },
    ],
  },
  {
    title: "Стек и инструменты",
    subtitle: "Tools & Tech",
    items: [
      {
        term: "Figma",
        desc: "Работа с дизайн-системами, использование Auto Layout, подготовка макетов к разработке.",
      },
      {
        term: "Adobe CS",
        desc: "Старый друг лучше новых двух.",
      },
      {
        term: "AI Workflow",
        desc: "Google AI Studio (для текстов, промтов, анализа), Gemini, ChatGPT, Perplexity, Lovable (для быстрых прототипов), Claude (для всего остального).",
      },
      {
        term: "Data Visualization",
        desc: "Профессиональная визуализация больших массивов данных и создание инфографики любой сложности.",
      },
    ],
  },
];

export default function Skills() {
  const { lang } = useLang();
  const columns = lang === "en" ? EN_SKILLS : COLUMNS;
  return (
    <section className="skills-section">
      <div className="skills-grid">
        {columns.map((col) => (
          <div key={col.title} className="skills-col">
            <h3 className="skills-col__title">{col.title}</h3>
            <div className="skills-col__subtitle">{col.subtitle}</div>
            <ul className="skills-col__list">
              {col.items.map((item) => (
                <li key={item.term} className="skills-col__item">
                  <span className="skills-col__term">{item.term}.</span>{" "}
                  <span className="skills-col__desc">{item.desc}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
