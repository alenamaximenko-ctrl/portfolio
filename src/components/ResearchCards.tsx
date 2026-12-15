import { applyNbsp } from "@/components/NotionRenderer";
import PageHoverPreview from "@/components/PageHoverPreview";
import { useMuseumText } from "@/i18n/museum";
import benchImg from "@/assets/research/bench-v2.png.asset.json";
import jtbdImg from "@/assets/research/jtbd.png.asset.json";
import interviewsImg from "@/assets/research/interviews-v2.png.asset.json";

const PAGE_BENCH = "2f7d71bdb1e0803ab625cf68f5651f8a";
const PAGE_SEGMENTS = "2e0d71bdb1e080969372ccebd6686fa0";
const PAGE_JTBD = "2e0d71bdb1e08088bec6d5d61702f9db";
const PAGE_INTERVIEWS = "2e0d71bdb1e08036b39ef51c0292a57a";

interface Props {
  onOpenPage?: (pageId: string) => void;
}

function T({ children }: { children: string }) {
  const t = useMuseumText();
  return <>{applyNbsp(t(children))}</>;
}

export default function ResearchCards({ onOpenPage }: Props) {
  const t = useMuseumText();
  const link = (pageId: string, text: string, emoji?: string) => (
    <PageHoverPreview pageId={pageId}>
    <span
      role="button"
      tabIndex={0}
      className="research-card__link"
      onClick={() => onOpenPage?.(pageId)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenPage?.(pageId);
        }
      }}
    >
      {emoji ? <span className="research-card__link-emoji">{emoji}&nbsp;</span> : null}
      {applyNbsp(t(text))}
    </span>
    </PageHoverPreview>
  );

  return (
    <div className="research-cards">
      {/* 1. Бенчмаркинг */}
      <article className="research-card">
        <div className="research-card__img">
          <img src={benchImg.url} alt={t("Бенчмаркинг и конкуренты")} loading="lazy" />
        </div>
        <h3 className="research-card__title"><T>Бенчмаркинг и конкуренты</T></h3>
        <div className="research-card__text-wrap">
          <p className="research-card__text">
            {link(PAGE_BENCH, "Проанализировала несколько компаний", "🌐")}
            <T> как на российском — Яндекс Путешествия, OneTwoTrip, так и на зарубежном рынке — Expedia, Trip.com, Airbnb — и выделила их сильные и слабые стороны.</T>
          </p>
        </div>
        <div className="research-card__box">
            <h4 className="research-card__box-title"><T>Выводы</T></h4>
            <p className="research-card__text">
              <T>Крупные игроки на трэвел-рынке решают схожие проблемы — кто-то с помощью спецпроектов (например, календарь от One Two Trip), кто-то с помощью ИИ-помощников.</T>
            </p>
            <p className="research-card__text">
              <T>К сильным сторонам относятся: красивые, привлекательные фотографии, наличие ориентировочно стоимости поездки, подстраиваемость поездки под фильтры пользователя. А также небольшие фишечки, например, погода в месте назначения.</T>
            </p>
        </div>
      </article>

      {/* 2. Сегментация и JTBD */}
      <article className="research-card">
        <div className="research-card__img">
          <img src={jtbdImg.url} alt={t("Сегментация и JTBD")} loading="lazy" />
        </div>
        <h3 className="research-card__title"><T>Сегментация и JTBD</T></h3>
        <div className="research-card__text-wrap">
          <p className="research-card__text">
            {link(PAGE_SEGMENTS, "Выделила основные сегменты пользователей", "🤹")}
            <T>: решительный — быстро переходят к покупке, планировщики — им нужно все взвесить, просчитать бюджет и собрать информацию, и мечтатели — без четких планов, но с вдохновением.</T>
          </p>
          <p className="research-card__text">
            <T>Для каждого сегмента я прописала </T>
            {link(PAGE_JTBD, "JTBD и составила поведенческие гипотезы", "🧳")}
            <T> для проверки на интервью.</T>
          </p>
        </div>
        <div className="research-card__box">
            <h4 className="research-card__box-title"><T>Работа с гипотезами</T></h4>
            <p className="research-card__text">
              <strong><T>Все гипотезы я разделила на три больших блока:</T></strong>
            </p>
            <ol className="research-card__sublist">
                  <li>
                    <strong><T>Как мы ищем идею</T></strong>
                    <T> поездки — какие фильтры нам нужны и их приоритетность при поиске: виза как отсекающий фактор, бюджет и другие критерии.</T>
                  </li>
                  <li>
                    <strong><T>Что нам нужно, чтобы решиться на покупку</T></strong>
                    <T> — пак необходимой информации (фотографии, чем заняться, билеты, отели). Здесь также появился вопрос, насколько люди доверяют ии-контенту.</T>
                  </li>
                  <li>
                    <strong><T>Как мы принимаем решение</T></strong>
                    <T> — какую информацию хотим сохранить на будущее и поделиться с друзьями.</T>
                  </li>
            </ol>
        </div>
      </article>

      {/* 3. Глубинные интервью */}
      <article className="research-card">
        <div className="research-card__img">
          <img src={interviewsImg.url} alt={t("Глубинные интервью")} loading="lazy" />
        </div>
        <h3 className="research-card__title"><T>Глубинные интервью</T></h3>
        <div className="research-card__text-wrap">
          <p className="research-card__text">
            <T>В соответствии с гипотезами я составила </T>
            {link(PAGE_INTERVIEWS, "скринер и сценарий для интервью", "📝")}
            <T>, нашла респондентов и расспросила их о том, как они планировали свой последний отпуск, как пришла идея следующего, и что для них реально важно при выборе направления поездки. </T>
            {link(PAGE_INTERVIEWS, "Расшифровки интервью и выводы собрала в таблице.", "💬")}
          </p>
        </div>
        <div className="research-card__box">
            <h4 className="research-card__box-title"><T>Инсайты из интервью</T></h4>
            <ul className="research-card__list">
              <li>
                <strong><T>Бюджет и сроки поездки взаимосвязаны:</T></strong>
                <T> всегда есть лимит, сколько можно потратить на короткую поездку, а сколько — на долгую.</T>
              </li>
              <li>
                <strong><T>Пользователи мыслят не ценой билета, а бюджетом всей поездки</T></strong>
                <T> (билет + отель + развлечения и еда).</T>
              </li>
              <li>
                <strong><T>Дополнительные материалы</T></strong>
                <T> (куда сходить, отзывы) необходимы как на этапе до покупки билета (помогают решиться на покупку), так и после.</T>
              </li>
              <li>
                <strong><T>Критичные фильтры</T></strong>
                <T> (без пересадок / с багажом и прочее) — если человек видит, что билет дешевый, но с 3 пересадками, он чувствует себя обманутым.</T>
              </li>
              <li>
                <strong><T>Визуал и короткие ролики</T></strong>
                <T> — самый сильный триггер интереса.</T>
              </li>
            </ul>
        </div>
      </article>
    </div>
  );
}
