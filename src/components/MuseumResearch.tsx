import { useMuseumText } from "@/i18n/museum";
import NotionRenderer, { applyNbsp } from "./NotionRenderer";
import PageHoverPreview from "./PageHoverPreview";

// Блоки, уходящие в левую колонку
const LEFT_IDS = [
  "31ad71bd-b1e0-8086-979e-c219993d1b3a", // heading «Небольшие интервью…»
  "31ad71bd-b1e0-805c-982a-d30d74bc1a13", // Я провела интервью…
  "328d71bd-b1e0-80c4-a33e-fb36351fe6f3", // плашка «Для граждан Турции…»
  "32cd71bd-b1e0-80cb-8491-d67116280f47", // Также я посмотрела как решают…
  "325d71bd-b1e0-80fd-9c9c-c52b5f6fed4c", // На основе полученной информации…
  "32cd71bd-b1e0-80c8-b6b7-e87c62a7c919", // Общий userflow приложения:
  "32cd71bd-b1e0-8042-bb78-fcfb0888dbf0", // Вот три основных сценария:
];

// Блоки правой колонки
const RIGHT_IDS = ["31ad71bd-b1e0-80ce-a23a-f30170633a6c"]; // Топ-5 болей пользователей

// Блоки, которые заменяем инлайн-ссылкой
const HIDDEN_IDS = ["325d71bd-b1e0-80cd-96ae-cf83de53e15f"];

const CONCLUSIONS_PAGE_ID = "31ad71bdb1e080e39b51f5a7a088ccff";

// после какого блока вставляем ссылку на выводы
const LINK_AFTER_ID = "31ad71bd-b1e0-805c-982a-d30d74bc1a13";

export const MUSEUM_RESEARCH_IDS = [...LEFT_IDS, ...RIGHT_IDS, ...HIDDEN_IDS];

interface Props {
  blocks: any[];
  pages: Record<string, { title: string; blocks: any[]; icon?: any }>;
  onOpenPage?: (id: string) => void;
}

export default function MuseumResearch({ blocks, pages, onOpenPage }: Props) {
  const t = useMuseumText();
  const byId = new Map(blocks.map((b: any) => [b.id, b]));
  const left = LEFT_IDS.map((id) => byId.get(id)).filter(Boolean);
  const right = RIGHT_IDS.map((id) => byId.get(id)).filter(Boolean);

  const linkIdx = left.findIndex((b: any) => b.id === LINK_AFTER_ID);
  const leftHead = linkIdx >= 0 ? left.slice(0, linkIdx + 1) : left;
  const leftTail = linkIdx >= 0 ? left.slice(linkIdx + 1) : [];

  const BENCH_ID = "32cd71bd-b1e0-80cb-8491-d67116280f47";
  const benchIdx = leftTail.findIndex((b: any) => b.id === BENCH_ID);
  const beforeBench = benchIdx >= 0 ? leftTail.slice(0, benchIdx) : leftTail;
  const fromBench = benchIdx >= 0 ? leftTail.slice(benchIdx) : [];

  const conclusionsLink = (
    <p className="museum-research__link-row">
      📌{" "}
      <PageHoverPreview pageId={CONCLUSIONS_PAGE_ID}>
        <button
          type="button"
          className="notion-link-blue"
          onClick={() => onOpenPage?.(CONCLUSIONS_PAGE_ID)}
        >
          {applyNbsp(t("Выводы по интервью и цитаты респондентов собрала в таблице"))}
        </button>
      </PageHoverPreview>
    </p>
  );

  return (
    <div className="museum-research">
      <div className="museum-research__col">
        <h2 className="museum-intro-card__title">{applyNbsp(t("Качественные исследования"))}</h2>
        <NotionRenderer blocks={leftHead} pages={pages} onOpenPage={onOpenPage} />
        {conclusionsLink}
        <NotionRenderer blocks={beforeBench} pages={pages} onOpenPage={onOpenPage} />
        {fromBench.length > 0 && (
          <h2 className="museum-intro-card__title museum-research__bench-title">
            {applyNbsp(t("Бенчмаркинг и проектирование"))}
          </h2>
        )}
        <NotionRenderer blocks={fromBench} pages={pages} onOpenPage={onOpenPage} />
      </div>
      <div className="museum-research__col">
        <NotionRenderer blocks={right} pages={pages} onOpenPage={onOpenPage} />
      </div>
    </div>
  );
}
