import { useMuseumText } from "@/i18n/museum";
import NotionRenderer from "@/components/NotionRenderer";

interface TestsSectionProps {
  blocks: any[];
  pages: Record<string, { title: string; blocks: any[]; icon?: any }>;
  onOpenPage?: (pageId: string) => void;
}

const ID = {
  bullet1: "2f8d71bd-b1e0-8051-9a53-cdd38a768465",
  bullet2: "2f8d71bd-b1e0-802f-8993-e2e250790f03",
  bullet3: "2f8d71bd-b1e0-8077-ac98-e4a065967613",
  testsLink: "318d71bd-b1e0-808c-9cdb-c90746904fff",
  testsResult: "2f8d71bd-b1e0-8039-b05f-fd76f3a18498",
  testsCallout: "2f8d71bd-b1e0-800f-b500-ca0015fe6b88",
  testsImage: "2f8d71bd-b1e0-8093-b0fe-f0cee0186d13",
};

/**
 * Aviasales, Part 2 (Тесты): two rows with 1/3 text (left) + 2/3 media (right).
 */
export default function TestsSection({ blocks, pages, onOpenPage }: TestsSectionProps) {
  const t = useMuseumText();
  const by = (id: string) => blocks.find((b) => b.id === id);
  const pick = (...ids: string[]) => ids.map(by).filter(Boolean);

  return (
    <div className="tests-section">
      <div className="ch2-row">
        <div className="ch2-text">
          <h2 className="notion-h2">
            {t("Забрала на проверку в прототипе:")}
          </h2>
          <div className="tests-note">
            🎮&nbsp;<br />
            {t("Чтобы результаты тестов были максимально приближены к\u00a0реальности, я собрала интерактивный прототип на коде с воссозданием сложной логики фильтрации, базой данных и фото, что позволило показать респондентам почти живой продукт.")}
          </div>
          <NotionRenderer
            blocks={pick(ID.bullet1, ID.bullet2, ID.bullet3)}
            pages={pages}
            onOpenPage={onOpenPage}
          />
        </div>
        <div className="ch2-images tests-video-col">
          <div className="notion-video tests-video-frame">
            <video
              className="notion-video-el"
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="auto"
            >
              <source
                src="/media/notion/aviasales/prototype-screencast.mp4"
                type="video/mp4"
              />
              <source
                src="/media/notion/aviasales/prototype-screencast.webm"
                type="video/webm"
              />
            </video>
          </div>

        </div>
      </div>

      <hr className="tests-divider" />


      <div className="ch2-row">
        <div className="ch2-text">
          <h2 className="notion-h2">
            {t("Для тестирования прототипа составила опросник и\u00a0запустила тест")}
          </h2>
          <NotionRenderer
            blocks={pick(ID.testsLink, ID.testsResult, ID.testsCallout)}
            pages={pages}
            onOpenPage={onOpenPage}
          />
        </div>
        <div className="ch2-images">
          <NotionRenderer blocks={pick(ID.testsImage)} pages={pages} onOpenPage={onOpenPage} />
          <div className="notion-image tests-extra-image">
            <img
              src="/media/notion/images/2e0d71bdb1e080e6bff6c7e615e35629.png"
              alt={t("Выводы по результатам тестирования прототипа")}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
