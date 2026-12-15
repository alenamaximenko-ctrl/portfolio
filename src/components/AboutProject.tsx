import { useMuseumText } from "@/i18n/museum";
import NotionRenderer from "@/components/NotionRenderer";
import finalScreencast from "@/assets/final-screencast-hq.mp4.asset.json";

interface AboutProjectProps {
  blocks: any[];
  pages: Record<string, { title: string; blocks: any[]; icon?: any }>;
  onOpenPage?: (pageId: string) => void;
}

export const ABOUT_DONE_IDS = [
  "2f7d71bd-b1e0-8046-8022-fde256013316",
  
  "2f7d71bd-b1e0-8030-b7df-ef6ed34a99b3",
  "2f8d71bd-b1e0-809f-870f-fef90c8d9d50",
  "2f7d71bd-b1e0-8073-931c-c075288da52a",
  "2f8d71bd-b1e0-80a7-ab91-ff35f76a524a",
];

export const ABOUT_DECISIONS_IDS = [
  "2f7d71bd-b1e0-808b-8a6b-f9c70446727a",
  "2f8d71bd-b1e0-8023-aaf9-edb220d6748d",
  "2f7d71bd-b1e0-80ae-9901-c9b2795da525",
  "2f7d71bd-b1e0-805d-9a11-ec2d8cf4db3b",
];

/** Заголовки блоков, которые заменяются этой плашкой */
export const ABOUT_HEADING_IDS = [
  "2f7d71bd-b1e0-8072-a1dd-f0cb72852a56",
  "2f7d71bd-b1e0-8065-9d04-e20b2dd81de6",
  "2f7d71bd-b1e0-8066-b9e1-dacb0ba714b9",
];

export const ABOUT_BLOCK_IDS = [
  "2f9d71bd-b1e0-80fa-9d9c-ce1966c66bc4",
  ...ABOUT_HEADING_IDS,
  ...ABOUT_DONE_IDS,
  ...ABOUT_DECISIONS_IDS,
];

export default function AboutProject({ blocks, pages, onOpenPage }: AboutProjectProps) {
  const t = useMuseumText();
  const pick = (ids: string[]) =>
    ids.map((id) => blocks.find((b) => b.id === id)).filter(Boolean);

  return (
    <section className="about-project">
      <h2 className="notion-h1 about-project__title">{t("О проекте очень коротко")}</h2>

      <div className="about-project__grid">
        <div className="about-project__text">
          <h3 className="notion-h3">{t("Что было сделано")}</h3>
          <NotionRenderer blocks={pick(ABOUT_DONE_IDS)} pages={pages} onOpenPage={onOpenPage} />

          <h3 className="notion-h3 about-project__subtitle">{t("Ключевые продуктовые решения")}</h3>
          <NotionRenderer blocks={pick(ABOUT_DECISIONS_IDS)} pages={pages} onOpenPage={onOpenPage} />
        </div>

        <div className="about-project__media">
          <div className="about-project__video-frame">
            <video
              className="notion-video-el"
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="auto"
              src={finalScreencast.url}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
