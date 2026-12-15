import { useMuseumText, useMuseumEnglish } from "@/i18n/museum";
import { museumBookingEnglish } from "@/i18n/museumImages";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import NotionRenderer from "./NotionRenderer";
import ImageLightbox from "./ImageLightbox";
import { applyNbsp } from "./NotionRenderer";
import personalCabinetVideo from "@/assets/personal-cabinet.mov.asset.json";
import personalCabinetHistory from "@/assets/personal-cabinet-history.png.asset.json";
import bookingVideo from "@/assets/booking-v2.mov.asset.json";
import bookingFlow from "@/assets/booking-flow.png.asset.json";
import bookingHands from "@/assets/booking-hands.png.asset.json";
import cardImg1 from "@/assets/museum-card-1.png.asset.json";
import cardImg2 from "@/assets/museum-card-2.png.asset.json";
import cardImg3 from "@/assets/museum-card-3.png.asset.json";

const CARD_IMAGES: Record<string, string> = {
  "325d71bdb1e080119d24d02f91d2bbf8": cardImg1.url,
  "325d71bdb1e080be9e75c49649d2de38": cardImg2.url,
  "325d71bdb1e080a39c88cabc7c3eca1e": cardImg3.url,
};

function AutoPlayVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.play().catch(() => {});
          } else {
            el.pause();
          }
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      className="museum-media-tile museum-media-tile--video"
    />
  );
}

const SCENARIOS = [
  { id: "325d71bdb1e080be9e75c49649d2de38", title: "Бронирование посещения и покупка билета или абонемента" },
  { id: "325d71bdb1e080119d24d02f91d2bbf8", title: "Подбор музея, навигация и аудиогиды" },
  { id: "325d71bdb1e080a39c88cabc7c3eca1e", title: "Личный кабинет: управление бронированиями, сохранёнки, история посещений" },
];

function Scenario3Content() {
  const t = useMuseumText();
  return (
    <div className="scenario3-content">
      <h3 className="scenario3-h3">{t("Что говорят пользователи")}</h3>

      <p className="scenario3-quote">
        <span className="scenario3-name">{t("Елена, турист:")}</span>
        <br />
        {t("«Я")}{"\u00a0"}{t("забыла проверить срок действия карты и")}{"\u00a0"}{t("она закончилась. С")}{"\u00a0"}{t("сегодняшними ценами это довольно обидно».")}</p>

      <p className="scenario3-quote">
        <span className="scenario3-name">{t("Алексей, турист:")}</span>
        <br />
        {applyNbsp(t("«Я в панике листаю почту, пытаясь найти этот *** QR-код и все в очереди меня ждут»."))}</p>

      <h3 className="scenario3-h3 scenario3-pain">{t("Боль")}</h3>
      <p className="scenario3-text scenario3-pain-text">
        {applyNbsp(
          t("Пользователь вынужден переключаться между разными приложениями: билеты хранятся в почте, планы — в заметках, а пластиковую карту легко оставить дома или пропустить окончание срока её действия.")
        )}
      </p>

      <h3 className="scenario3-h3">JTBD 1</h3>
      <p className="scenario3-text">
        {applyNbsp(
          t("Когда я планирую путешествие, я хочу сохранить список мест для посещения, а также зафиксировать те локации, где я уже побывал, чтобы упорядочить и структурировать свой опыт путешествий, чтобы я мог вести хронику своих поездок и легко делиться рекомендациями с другими.")
        )}
      </p>

      <h3 className="scenario3-h3">JTBD 2</h3>
      <p className="scenario3-text">
        {applyNbsp(
          t("Когда у меня есть Museum Pass мне нужно четко видеть, сколько времени осталось до конца действия карты: чтобы я мог спланировать максимум посещений до конца срока и избежать неловкой ситуации (отказа) на турникете.")
        )}
      </p>

      <h3 className="scenario3-h3 scenario3-solution">{t("Решение")}</h3>
      <p className="scenario3-text scenario3-solution-text">
        <strong>{t("Смарт-профиль:")}</strong>{" "}
        {applyNbsp(
          t("консолидация билетов, музейной карты и планов в едином интерфейсе для полного контроля над путешествием.")
        )}
      </p>

      <p className="scenario3-text"><strong>{t("Что берем в")}{"\u00a0"}{t("решение:")}</strong></p>
      <ul className="scenario3-list">
        <li>
          <strong>{t("Интуитивная система сохранения:")}</strong>{" "}
          {applyNbsp(t("понятный инструмент для добавления музеев в закладки."))}
        </li>
        <li>
          <strong>{t("Органайзер документов:")}</strong>{" "}
          {applyNbsp(
            t("централизованное хранение билетов и бронирований с функцией напоминаний.")
          )}
        </li>
        <li>
          <strong>{t("Хроника поездок:")}</strong>{" "}
          {applyNbsp(t("учет и трекинг уже посещенных мест."))}
        </li>
        <li>
          <strong>{t("Контроль времени:")}</strong>{" "}
          {applyNbsp(
            t("наглядный визуальный таймер обратного отсчета (в днях и часах) для временных абонементов.")
          )}
        </li>
        <li>
          <strong>{t("Предупреждения:")}</strong>{" "}
          {applyNbsp(t("проактивные уведомления о скором истечении срока действия карты."))}
        </li>
      </ul>
    </div>
  );
}

function ScenarioAudioContent() {
  const t = useMuseumText();
  return (
    <div className="scenario3-content">
      <h3 className="scenario3-h3">{t("Что говорят пользователи")}</h3>

      <p className="scenario3-quote">
        <span className="scenario3-name">Zeynep, local citizen:</span>
        <br />
        {t("«Мне неприятно трогать аудиогид, который до меня держали в руках сотни людей».")}</p>

      <h3 className="scenario3-h3 scenario3-pain">{t("Боль")}</h3>
      <p className="scenario3-text scenario3-pain-text">
        {applyNbsp(
          t("Посетителей отпугивают вопросы гигиены, очереди за плеерами и устаревшие технологии.")
        )}
      </p>


      <h3 className="scenario3-h3 scenario3-solution">{t("Решение")}</h3>
      <p className="scenario3-text scenario3-solution-text">
        {applyNbsp(
          t("Аудиогид перенесен в смартфон посетителя — доступ к контенту без очередей и контакта с общими аудиогидами.")
        )}
      </p>

      <p className="scenario3-text"><strong>{t("Что берем в")}{"\u00a0"}{t("решение:")}</strong></p>
      <ul className="scenario3-list">
        <li>
          <strong>{t("Быстрый запуск:")}</strong>{" "}
          {applyNbsp(t("легкое сканирование QR-кода через приложение."))}
        </li>
        <li>
          <strong>{t("Качественное наполнение:")}</strong>{" "}
          {applyNbsp(t("увлекательный и многоязычный аудиоконтент."))}
        </li>
      </ul>
    </div>
  );
}

function ScenarioNavigationContent() {
  const t = useMuseumText();
  return (
    <div className="scenario3-content">
      <h3 className="scenario3-h3">{t("Что говорят пользователи")}</h3>

      <p className="scenario3-quote">
        <span className="scenario3-name">{t("Клэр, туристка:")}</span>
        <br />
        {applyNbsp(
          t("«Меня раздражает прыгать из Google Maps на сайты музеев. Я стою посреди улицы и мне нужно сориентироваться: куда идти?»")
        )}
      </p>



      <h3 className="scenario3-h3">JTBD</h3>
      <p className="scenario3-text">
        {applyNbsp(
          t("Когда я планирую культурную программу, мне нужно быстро найти места, которые соответствуют моим интересам или находятся прямо сейчас рядом со мной, чтобы я мог легко выбрать наиболее релевантный музей без долгого поиска.")
        )}
      </p>

      <p className="scenario3-text"><strong>{t("Что берем в")}{"\u00a0"}{t("решение:")}</strong></p>
      <ul className="scenario3-list">
        <li>
          <strong>{t("Гибкая фильтрация:")}</strong>{" "}
          {applyNbsp(t("возможность сортировки и отбора по типу, тематике, популярности и расстоянию."))}
        </li>
        <li>
          <strong>{t("Гео-привязка:")}</strong>{" "}
          {applyNbsp(t("выдача результатов и подбор мест на основе реальной геолокации пользователя."))}
        </li>
      </ul>
    </div>
  );
}

function ScenarioBookingIntro() {
  const t = useMuseumText();
  return (
    <div className="scenario3-content">
      <h3 className="scenario3-h3">{t("Что говорят пользователи")}</h3>

      <p className="scenario3-quote">
        <span className="scenario3-name">{t("Умит, 29 лет (Местный житель, с")}{"\u00a0"}{t("семьей):")}</span>
        <br />
        {applyNbsp(t("«Мы провели больше времени в очереди на вход, чем внутри самого музея»."))}
      </p>

      <h3 className="scenario3-h3 scenario3-pain">{t("Боль")}</h3>
      <p className="scenario3-text scenario3-pain-text">
        {applyNbsp(
          t("Посетители тратят слишком много времени в различных очередях, что нарушает их планы и портит общее впечатление от поездки.")
        )}
      </p>
    </div>
  );
}

function ScenarioBookingPainTwo() {
  const t = useMuseumText();
  return (
    <div className="scenario3-content">
      <h3 className="scenario3-h3 scenario3-pain">{t("Боль")}</h3>
      <p className="scenario3-text scenario3-pain-text">
        {applyNbsp(
          t("Туристы не знают, что входит в абонементы, и не догадываются, что покупая их, можно сэкономить на посещении музеев.")
        )}
      </p>
    </div>
  );
}
function BookingScenarioRow({
  headingText,
  sub,
  pages,
  onOpenPage,
  calculatorImg,
}: {
  headingText: string;
  sub: Sub;
  pages: Record<string, { title: string; blocks: any[]; icon?: any }>;
  onOpenPage?: (id: string) => void;
  calculatorImg: any[];
}) {
  const t = useMuseumText();
  const english = useMuseumEnglish();
  const painTwoRef = useRef<HTMLDivElement | null>(null);
  const calcImgRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const [painTwoOffset, setPainTwoOffset] = useState(0);

  useLayoutEffect(() => {
    offsetRef.current = painTwoOffset;
  }, [painTwoOffset]);

  useLayoutEffect(() => {
    const sync = () => {
      const painEl = painTwoRef.current;
      const calcEl = calcImgRef.current;
      if (!painEl || !calcEl) return;
      const painTopWithOffset = painEl.getBoundingClientRect().top;
      const painTopNatural = painTopWithOffset - offsetRef.current;
      const calcTop = calcEl.getBoundingClientRect().top;
      const delta = calcTop - painTopNatural;
      const next = delta > 0 ? delta : 0;
      if (Math.abs(next - offsetRef.current) > 0.5) {
        offsetRef.current = next;
        setPainTwoOffset(next);
      }
    };
    // Run after layout settles
    const raf = requestAnimationFrame(sync);
    const ro = new ResizeObserver(sync);
    if (painTwoRef.current) ro.observe(painTwoRef.current);
    if (calcImgRef.current) ro.observe(calcImgRef.current);
    ro.observe(document.body);
    window.addEventListener("resize", sync);
    const imgs = document.querySelectorAll<HTMLImageElement>(
      ".booking-right-col img"
    );
    imgs.forEach((img) => {
      if (!img.complete) img.addEventListener("load", sync);
    });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", sync);
      imgs.forEach((img) => img.removeEventListener("load", sync));
    };
  }, []);



  return (
    <div className="museum-sub-row museum-sub-row--independent">
      <div className="museum-sub-text">
        <p className="scenario-booking-lead">
          <strong>
            {applyNbsp(
              t("Спроектировала два сценария: калькулятор выгоды и бронирование посещения.")
            )}
          </strong>
        </p>
        <p className="scenario-booking-lead">
          {applyNbsp(
            t("Эти сценарии закрывают две важные потребности путешественника:")
          )}
        </p>
        <ul className="scenario-booking-list">
          <li>
            {applyNbsp(
              t("Рациональное планирование бюджета: возможность сравнить затраты и выбрать наиболее выгодный вариант (разовые билеты или единый абонемент).")
            )}
          </li>
          <li>
            {applyNbsp(
              t("Быстрое оформление визита: пошаговый процесс выбора билетов, даты, времени и оплаты, чтобы избежать очередей.")
            )}
          </li>
        </ul>
        <ScenarioBookingIntro />
        {headingText && (
          <h2 className="museum-sub-title museum-sub-title--inner">{applyNbsp(t(headingText))}</h2>
        )}
        {sub.textBlocks.length > 0 && (
          <div className="scenario3-intro">
            <NotionRenderer
              blocks={sub.textBlocks}
              pages={pages}
              onOpenPage={onOpenPage}
            />
          </div>
        )}
        <ScenarioBookingContent />
        <div
          ref={painTwoRef}
          style={{ marginTop: painTwoOffset ? `${painTwoOffset}px` : undefined }}
        >
          <ScenarioBookingPainTwo />
        </div>
        <ScenarioCalculatorContent />
      </div>
      <div className="museum-sub-images booking-right-col">
        <div className="museum-media-pair">
          <AutoPlayVideo src={bookingVideo.url} />
          <img
            src={bookingHands.url}
            alt=""
            loading="lazy"
            className="museum-media-tile"
          />
        </div>
        <img
          src={english ? museumBookingEnglish : bookingFlow.url}
          alt=""
          loading="lazy"
          className="museum-flow-image"
        />
        {calculatorImg.length > 0 && (
          <div ref={calcImgRef}>
            <NotionRenderer
              blocks={calculatorImg}
              pages={pages}
              onOpenPage={onOpenPage}
            />
          </div>
        )}
      </div>
    </div>
  );
}


function ScenarioBookingContent() {
  const t = useMuseumText();
  return (
    <div className="scenario3-content">
      <h3 className="scenario3-h3 scenario3-solution">
        {t("Решение: бронирование времени посещения и")}{"\u00a0"}{t("онлайн-покупка билетов")}</h3>
      <p className="scenario3-text scenario3-solution-text">
        {applyNbsp(
          t("Функция предварительного бронирования конкретного времени входа и онлайн-покупка билетов для минимизации очередей.")
        )}
      </p>

      <p className="scenario3-text"><strong>{t("Что берем в")}{"\u00a0"}{t("решение:")}</strong></p>
      <ul className="scenario3-list">
        <li>
          <strong>{t("Бесшовный процесс бронирования:")}</strong>{" "}
          {applyNbsp(t("удобная покупка и бронирование с отображением доступных мест в реальном времени."))}
        </li>
        <li>
          <strong>{t("Цифровой пропуск:")}</strong>{" "}
          {applyNbsp(t("электронный или сканируемый билет для мгновенного доступа."))}
        </li>
      </ul>
    </div>
  );
}

function ScenarioCalculatorContent() {
  const t = useMuseumText();
  return (
    <div className="scenario3-content">
      <h3 className="scenario3-h3 scenario3-solution">{t("Решение: калькулятор выгоды при")}{"\u00a0"}{t("покупке отдельных билетов или")}{"\u00a0"}{t("карты")}{"\n"}</h3>
      <p className="scenario3-text scenario3-solution-text">
        <strong>{applyNbsp(t("Цель сценария:"))}</strong>{" "}
        {applyNbsp(
          t("помочь пользователю быстро оценить финансовую выгоду и принять обоснованное решение о покупке абонемента (Museum Pass) или индивидуальных билетов на основе его личных планов.")
        )}
      </p>

      <p className="scenario3-text"><strong>{applyNbsp(t("Основные шаги флоу:"))}</strong></p>
      <ol className="scenario3-list scenario3-list--numbered">
        <li>
          <strong>{t("Сравнение цен:")}</strong>{" "}
          {applyNbsp(t("на главном экране калькулятора пользователь сразу видит разницу в стоимости между покупкой билетов по отдельности (например, €137) и единой картой (например, €105 с указанием процента экономии — Save 27%)."))}
        </li>
        <li>
          <strong>{t("Создание списка музеев:")}</strong>{" "}
          {applyNbsp(t("возможность легко находить нужные локации через поиск и добавлять их в список сравнения (Add to compare)."))}
        </li>
        <li>
          <strong>{t("Выбор и покупка карты:")}</strong>{" "}
          {applyNbsp(t("если покупка абонемента выгоднее, пользователь может в один клик перейти на экран соответствующей музейной карты, изучить список включенных в неё мест и моментально её приобрести."))}
        </li>
      </ol>
    </div>
  );
}

function MuseumTestingContent() {
  const t = useMuseumText();
  return (
    <div className="museum-final-block">
      <h2 className="notion-h2">{t("Тестирование концепта")}</h2>
      <p className="notion-paragraph">
        {applyNbsp(
          t("После проектирования ключевых экранов было проведено юзабилити-тестирование на пользователях. Тесты показали отличные результаты:")
        )}
      </p>
      <ul className="notion-bulleted-list">
        <li>
          <strong>{applyNbsp(t("Прозрачность интерфейса:"))}</strong>{" "}
          {applyNbsp(
            t("респонденты легко и без подсказок проходили шаги от выбора музея до оплаты.")
          )}
        </li>
        <li>
          <strong>{applyNbsp(t("Высокий отклик:"))}</strong>{" "}
          {applyNbsp(
            t("пользователи положительно оценили функционал калькулятора выгоды и удобство бронирования времени, отметив, что такое решение помогает легче планировать свой день.")
          )}
        </li>
        <li>
          <strong>{applyNbsp(t("Достижение целей:"))}</strong>{" "}
          {applyNbsp(
            t("концепт подтвердил свою жизнеспособность — оставленные продуктовые гипотезы подтвердились, а пользователи выразили готовность использовать такое приложение в реальных путешествиях.")
          )}
        </li>
      </ul>
    </div>
  );
}

function MuseumNextStepsContent() {
  const t = useMuseumText();
  return (
    <div className="museum-final-block">
      <h2 className="notion-h2">{t("Что дальше?")}</h2>
      <p className="notion-paragraph">
        {applyNbsp(t("При внедрении проекта в жизнь я бы предприняла следующие шаги:"))}
      </p>
      <ol className="notion-numbered-list">
        <li>
          <strong>{applyNbsp(t("Масштабирование исследований:"))}</strong>{" "}
          {applyNbsp(
            t("тестирования на более широкой выборке для сбора репрезентативных количественных метрик.")
          )}
        </li>
        <li>
          <strong>{applyNbsp(t("Поэтапное внедрение:"))}</strong>{" "}
          {applyNbsp(
            t("постепенный запуск ключевых функций (калькулятор, бронирование, аудиогиды) для контроля технической стабильности и сбора первой обратной связи в реальных условиях.")
          )}
        </li>
        <li>
          <strong>{applyNbsp(t("Локализация:"))}</strong>{" "}
          {applyNbsp(
            t("адаптация интерфейса, аудиогидов и карточек музеев под разные языки для удобства международных путешественников.")
          )}
        </li>
        <li>
          <strong>{applyNbsp(t("Оптимизация авторизации:"))}</strong>{" "}
          {applyNbsp(
            t("тестирование различных способов быстрой регистрации и входа в приложение (через Apple ID, Google, социальные сети) для минимизации процента ухода пользователей на первом экране.")
          )}
        </li>
        <li>
          <strong>{applyNbsp(t("Проектирование онбординга:"))}</strong>{" "}
          {applyNbsp(
            t("внедрение короткого и вовлекающего интерактивного тура при первом запуске приложения, чтобы быстрее знакомить пользователей с ценностью продукта.")
          )}
        </li>
        <li>
          <strong>{applyNbsp(t("Поддержка и актуализация контента:"))}</strong>{" "}
          {applyNbsp(
            t("создание контент-стратегии для регулярного обновления аудиогидов, добавления новых локаций и контроля актуальности цен в реальном времени.")
          )}
        </li>
      </ol>
    </div>
  );
}


function firstImage(blocks: any[]): string | null {
  if (!Array.isArray(blocks)) return null;
  for (const b of blocks) {
    if (b?.type === "image") {
      return b.image?.file?.url || b.image?.external?.url || null;
    }
  }
  return null;
}


type Sub = { heading: string | null; textBlocks: any[]; imageBlocks: any[] };

function splitSubsections(blocks: any[]): Sub[] {
  const subs: Sub[] = [];
  let current: Sub = { heading: null, textBlocks: [], imageBlocks: [] };
  for (const b of blocks || []) {
    if (b?.type === "heading_2" || b?.type === "heading_3") {
      if (current.textBlocks.length || current.imageBlocks.length || current.heading) {
        subs.push(current);
      }
      const text =
        b[b.type]?.rich_text?.map((t: any) => t.plain_text).join("") || "";
      current = { heading: text, textBlocks: [], imageBlocks: [] };
    } else if (b?.type === "image") {
      current.imageBlocks.push(b);
    } else {
      // skip empty paragraphs
      const isEmpty =
        b?.type === "paragraph" &&
        (!b.paragraph?.rich_text || b.paragraph.rich_text.length === 0);
      if (!isEmpty) current.textBlocks.push(b);
    }
  }
  if (current.textBlocks.length || current.imageBlocks.length || current.heading) {
    subs.push(current);
  }
  return subs;
}

export default function MuseumScenarios({
  pages,
  onOpenPage,
}: {
  pages: Record<string, { title: string; blocks: any[]; icon?: any }>;
  onOpenPage?: (id: string) => void;
}) {
  const t = useMuseumText();
  const sectionOrder = [1, 0, 2];
  const orderedScenarios = sectionOrder.map((idx) => SCENARIOS[idx]);
  const cards = orderedScenarios.map((s) => {
    const page = pages[s.id];
    const cover = CARD_IMAGES[s.id] || (page ? firstImage(page.blocks) : null);
    return {
      ...s,
      originalIndex: SCENARIOS.findIndex((sc) => sc.id === s.id),
      cover,
      blocks: page?.blocks || [],
    };
  });

  return (
    <div className="museum-scenarios">
      <ImageLightbox />
      <h2 className="museum-section-title museum-scenarios__heading">
        {applyNbsp(t("Три основных сценария использования приложения"))}
      </h2>
      <div className="museum-scenarios__grid">
        {cards.map((c, i) => (
          <button
            key={c.id}
            type="button"
            className="museum-scenario-card"
            onClick={() => {
              const el = document.getElementById(`scenario-${i + 1}`);
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            {c.cover && (
              <div className="museum-scenario-card__img">
                <img src={c.cover} alt={c.title} loading="lazy" />
              </div>
            )}
            <h3 className="museum-scenario-card__title">{applyNbsp(t(c.title))}</h3>
          </button>
        ))}
      </div>

      {cards.map((c, i) => {
        const subs = splitSubsections(c.blocks);

        if (c.originalIndex === 2) {
          // Scenario 3: text flows independently of images on the right
          const introTextBlocks = subs[0]?.textBlocks || [];

          // Collect all images in original order
          const allImages: any[] = [];
          subs.forEach((s) => allImages.push(...s.imageBlocks));

          const firstImg = allImages[0];
          const firstImgSrc =
            firstImg?.image?.file?.url || firstImg?.image?.external?.url;

          // Remove the second image (the one with lots of text/UI labels)
          const restImages = allImages.slice(2);

          return (
            <section
              key={c.id}
              id={`scenario-${i + 1}`}
              className="museum-scenario-section"
            >
              <h2 className="museum-section-title">{applyNbsp(`${i + 1}. ${t(c.title)}`)}</h2>
              <div className="museum-sub-row museum-sub-row--independent">
                <div className="museum-sub-text">
                  {subs[0]?.heading && (
                    <h2 className="museum-sub-title museum-sub-title--inner">
                      {"\n"}
                    </h2>
                  )}
                  {introTextBlocks.length > 0 && (
                    <div className="scenario3-intro">
                      <NotionRenderer
                        blocks={introTextBlocks}
                        pages={pages}
                        onOpenPage={onOpenPage}
                      />
                    </div>
                  )}
                  <Scenario3Content />
                  {subs.slice(1).map((sub, si) => (
                    <div key={si}>
                      {sub.heading && (
                        <h3 className="scenario3-h3">{applyNbsp(t(sub.heading))}</h3>
                      )}
                      {sub.textBlocks.length > 0 && (
                        <NotionRenderer
                          blocks={sub.textBlocks}
                          pages={pages}
                          onOpenPage={onOpenPage}
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div className="museum-sub-images">
                  <div className="museum-media-pair">
                    <AutoPlayVideo src={personalCabinetVideo.url} />
                    <img
                      src={personalCabinetHistory.url}
                      alt=""
                      loading="lazy"
                      className="museum-media-tile"
                    />
                  </div>
                  {restImages.length > 0 && (
                    <NotionRenderer
                      blocks={restImages}
                      pages={pages}
                      onOpenPage={onOpenPage}
                    />
                  )}
                </div>
              </div>
            </section>
          );
        }

        return (
          <section
            key={c.id}
            id={`scenario-${i + 1}`}
            className="museum-scenario-section"
          >
            <h2 className="museum-section-title">{applyNbsp(`${i + 1}. ${t(c.title)}`)}</h2>
            {(() => { let skippedFirst = false; return subs.map((sub, si) => {
              const headingText = sub.heading || "";
              const isAudioGuide =
                sub.heading && /Аудиогид|BYOD|аудиогид/.test(sub.heading);
              const isNavigation =
                sub.heading && /Навигация|🗺|навигация/.test(sub.heading);

              const getImages = (blocks: any[]) => {
                if (c.originalIndex !== 1) return blocks;
                if (skippedFirst) return blocks;
                if (blocks.length === 0) return blocks;
                skippedFirst = true;
                return blocks.slice(1);
              };

              if (isAudioGuide) {
                if (sub.imageBlocks.length > 0 && !skippedFirst) {
                  skippedFirst = true;
                }
                return (
                  <div key={si} className="museum-sub-row museum-sub-row--independent">
                    <div className="museum-sub-text">
                      {headingText && (
                        <h2 className="museum-sub-title museum-sub-title--inner">
                          {applyNbsp(t("🎧 Аудиогид в приложении — решение проблемы брезгливости и старых устройств"))}
                        </h2>
                      )}
                      {sub.textBlocks.length > 0 && (
                        <div className="scenario3-intro">
                          <NotionRenderer
                            blocks={sub.textBlocks}
                            pages={pages}
                            onOpenPage={onOpenPage}
                          />
                        </div>
                      )}
                      <ScenarioAudioContent />
                    </div>
                    <div className="museum-sub-images">
                      {sub.imageBlocks.length > 1 && (
                        <NotionRenderer
                          blocks={[sub.imageBlocks[1]]}
                          pages={pages}
                          onOpenPage={onOpenPage}
                        />
                      )}
                    </div>
                  </div>
                );
              }

              if (isNavigation) {
                const navImages = getImages(sub.imageBlocks);
                return (
                  <div key={si} className="museum-sub-row museum-sub-row--independent">
                    <div className="museum-sub-text">
                      {headingText && (
                        <h2 className="museum-sub-title museum-sub-title--inner">
                          {applyNbsp(t(headingText.replace(/^\n/, "")))}
                        </h2>
                      )}
                      {sub.textBlocks.length > 0 && (
                        <div className="scenario3-intro">
                          <NotionRenderer
                            blocks={sub.textBlocks}
                            pages={pages}
                            onOpenPage={onOpenPage}
                          />
                        </div>
                      )}
                      <ScenarioNavigationContent />
                    </div>
                    <div className="museum-sub-images">
                      {navImages.length > 0 && (
                        <NotionRenderer
                          blocks={navImages}
                          pages={pages}
                          onOpenPage={onOpenPage}
                        />
                      )}
                    </div>
                  </div>
                );
              }

              if (c.originalIndex === 0 && si === 0) {
                // Pick the calculator image (first in Notion); booking flow image is already shown via uploaded asset
                const calculatorImg = sub.imageBlocks.length > 0
                  ? [sub.imageBlocks[0]]
                  : [];
                return (
                  <BookingScenarioRow
                    key={si}
                    headingText={headingText}
                    sub={sub}
                    pages={pages}
                    onOpenPage={onOpenPage}
                    calculatorImg={calculatorImg}
                  />
                );
              }


              return (
                <div key={si} className="museum-sub-row">
                  <div className="museum-sub-text">
                    {headingText && (
                      <h2 className="museum-sub-title museum-sub-title--inner">{applyNbsp(t(headingText))}</h2>
                    )}
                    {sub.textBlocks.length > 0 && (
                      <NotionRenderer
                        blocks={sub.textBlocks}
                        pages={pages}
                        onOpenPage={onOpenPage}
                      />
                    )}
                  </div>
                  <div className="museum-sub-images">
                    {(() => {
                      const imgs =
                        c.originalIndex === 0 && sub.imageBlocks.length >= 2
                          ? [
                              sub.imageBlocks[1],
                              sub.imageBlocks[0],
                              ...sub.imageBlocks.slice(2),
                            ]
                          : sub.imageBlocks;
                      const finalImgs = getImages(imgs);
                      return finalImgs.length > 0 ? (
                        <NotionRenderer
                          blocks={finalImgs}
                          pages={pages}
                          onOpenPage={onOpenPage}
                        />
                      ) : null;
                    })()}
                  </div>
                </div>
              );
            });})()}
          </section>
        );
      })}
      <section className="museum-final-section">
        <MuseumTestingContent />
      </section>
      <section className="museum-final-section">
        <MuseumNextStepsContent />
      </section>

    </div>
  );
}
