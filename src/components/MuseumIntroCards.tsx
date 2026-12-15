import { useMuseumText } from "@/i18n/museum";
import { applyNbsp } from "./NotionRenderer";

export const MUSEUM_INTRO_BLOCK_IDS = [
  "31ad71bd-b1e0-800e-9a93-c6a626b718dc", // heading «Проблема и контекст»
  "31ad71bd-b1e0-8063-a824-d3e33acbc6f4", // Большинство значимых...
  "31ad71bd-b1e0-8073-9e0a-d2becdde6221", // Однако на практике... (+ плашка целей)
  "325d71bd-b1e0-801d-b910-f74d3ede082c", // пустой параграф
  "31ad71bd-b1e0-80cf-8370-cd0bb919ceb0", // heading «Что было сделано»
  "31ad71bd-b1e0-80e6-8937-ef22cff964fe",
  "31ad71bd-b1e0-809f-8fe6-c6f971fd07c6",
  "31ad71bd-b1e0-8032-961c-fde3de1a0de0",
  "31ad71bd-b1e0-8043-ac13-cc49948a3882",
  "31ad71bd-b1e0-8086-b73e-dcf16e1d63dd",
];

export default function MuseumIntroCards() {
  const t = useMuseumText();
  return (
    <div className="museum-intro-cards">
      <section className="museum-intro-card museum-intro-card--plain">
        <h2 className="museum-intro-card__title">{applyNbsp(t("Проблема и контекст"))}</h2>
        <p className="museum-intro-card__text">
          {applyNbsp(
            t("Большинство значимых исторических объектов и музеев Турции имеют общую систему билетов: можно купить разовый вход, а можно — выгодные комбинированные карты (Museum Pass) на несколько дней.")
          )}
        </p>
        <p className="museum-intro-card__text">
          ☹️{" "}
          <strong>{applyNbsp(t("На практике система работает неэффективно."))}</strong>{" "}
          {applyNbsp(
            t("Разовые билеты стоят дорого, а выгода комбинированных — непонятна туристам.")
          )}
        </p>
        <p className="museum-intro-card__text">
          🥴{" "}
          <strong>
            {applyNbsp(t("Туристы посещают самые популярные музеи, а менее известные музеи пустуют,"))}
          </strong>{" "}
          {applyNbsp(t("потому что туристы о них не знают."))}
        </p>
        <p className="museum-intro-card__text">
          😵‍💫{" "}
          <strong>
            {applyNbsp(
              t("Приложение MuseumPass морально устарело и представляет собой кальку с сайта.")
            )}
          </strong>
        </p>
      </section>

      <section className="museum-intro-card museum-intro-card--plain">
        <h2 className="museum-intro-card__title">{applyNbsp(t("Бизнес-цели проекта"))}</h2>
        <p className="museum-intro-card__text">
          {applyNbsp(
            t("Разработать дизайн-концепт приложения, способный не просто улучшить пользовательский опыт, но и решить три приоритетные бизнес-задачи:")
          )}
        </p>
        <ul className="museum-intro-card__list">
          <li>
            <strong>{applyNbsp(t("Рост продаж (CR и AOV):"))}</strong>{" "}
            {applyNbsp(
              t("увеличить долю онлайн-покупок абонементов Museum Pass и поднять средний чек.")
            )}
          </li>
          <li>
            <strong>{t("Сокращение очередей:")}</strong>{" "}
            {applyNbsp(
              t("разгрузить кассы на входе за счет удобного предбронирования сеансов в пиковые часы.")
            )}
          </li>
          <li>
            <strong>{t("Оптимизация OpEx:")}</strong>{" "}
            {applyNbsp(
              t("оцифровать физические аудиогиды, перенеся их на смартфоны туристов. Это снизит расходы на обслуживание устройств и увеличит метрику Adoption Rate.")
            )}
          </li>
        </ul>
        <p className="museum-intro-card__text museum-intro-card__note">
          {"\n"}
        </p>
      </section>

      <section className="museum-intro-card">
        <h2 className="museum-intro-card__title">{t("✨ Что было сделано")}</h2>
        <ol className="museum-intro-card__list museum-intro-card__list--num">
          <li>
            <strong>
              {applyNbsp(
                t("Провела исследование рынка и аудитории — через оффлайн интервью и бенчмаркинг.")
              )}
            </strong>
          </li>
          <li>
            <strong>{t("Выделила на\u00A0их основе JTBD")}</strong>
            {applyNbsp(t(": какие конкретные проблемы посетителя будем решать."))}
          </li>
          <li>
            <strong>{t("Архитектура и\u00A0проектирование:")}</strong>{" "}
            {applyNbsp(
              t("сделала User Flow, продумала навигацию и отрисовала черновые вайрфреймы.")
            )}
          </li>
          <li>
            {applyNbsp(t("Разработала "))}{" "}
            <strong>{t("визуальную концепцию")}</strong>{" "}
            {applyNbsp(
              t("на основе турецких орнаментов и музейных экспонатов, собрала интерактивный прототип.")
            )}
          </li>
          <li>
            <strong>{t("Тестирование:")}</strong>{" "}
            {applyNbsp(
              t("проверила интерфейс на пользователях, собрала фидбек по ключевым фичам и внесла корректировки.")
            )}
          </li>
        </ol>
      </section>
    </div>
  );
}
