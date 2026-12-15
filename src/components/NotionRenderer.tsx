import { useMuseumText, useMuseumEnglish } from "@/i18n/museum";
import { MUSEUM_EN_IMAGES } from "@/i18n/museumImages";
import { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import BeforeAfterSlider from "./BeforeAfterSlider";
import PageHoverPreview from "./PageHoverPreview";
import museumBefore from "@/assets/museum-before.png.asset.json";
import museumAfter from "@/assets/museum-after.png.asset.json";
import kakSeychasImg from "@/assets/kak-seychas.png.asset.json";
import reshenieImg from "@/assets/reshenie.png.asset.json";

// Ручная подмена изображений по id блока Notion
const IMAGE_OVERRIDES: Record<string, string> = {
  "31ad71bd-b1e0-8000-a4b5-ed77c4b326f4": kakSeychasImg.url,
  "31ad71bd-b1e0-80dd-a719-e82ac5b09dc7": reshenieImg.url,
};

function MuseumImage({ blockId, src, caption }: { blockId: string; src?: string; caption: string }) {
  const english = useMuseumEnglish();
  const t = useMuseumText();
  return <img src={english ? MUSEUM_EN_IMAGES[blockId] ?? src : src} alt={t(caption)} loading="lazy" />;
}

function MuseumBeforeAfter() {
  return (
    <div className="notion-paragraph">
      <BeforeAfterSlider
        beforeSrc={museumBefore.url}
        afterSrc={museumAfter.url}
        alt="Сравнение интерфейса до и после редизайна"
      />
    </div>
  );
}

function MuseumGoalsPlaque() {
  return (
    <div className="museum-goals-plaque">
      <p className="museum-goals-intro">
        Проект разработан в&nbsp;рамках дизайн-конкурса. Перед концептом стояли задачи не&nbsp;просто улучшить интерфейс, но&nbsp;и&nbsp;решить конкретные бизнес-задачи:
      </p>
      <ul className="museum-goals-list">
        <li>
          <strong>Стимулирование продаж:</strong> рост конверсии (CR) в&nbsp;покупку абонементов Museum Pass и&nbsp;увеличение среднего чека (AOV).
        </li>
        <li>
          <strong>Оптимизация трафика:</strong> разгрузить очереди на&nbsp;входе в&nbsp;музеи за&nbsp;счёт&nbsp; предбронирования посещения (сокращение времени ожидания в&nbsp;пиковые часы и&nbsp;увеличение доли онлайн-бронирований).
        </li>
        <li>
          <strong>Сокращение расходов на&nbsp;обслуживание:</strong> перенести аудиогиды на&nbsp;смартфон посетителя без необходимости выдачи и&nbsp;дезинфекции физических аудиогидов. Цель&nbsp;— снижение операционных расходов (OpEx) и&nbsp;рост вовлечённости в&nbsp;аудиоконтент (Adoption Rate).
        </li>
      </ul>
    </div>
  );
}

interface RichText {
  type: string;
  plain_text: string;
  href?: string | null;
  annotations?: {
    bold?: boolean;
    italic?: boolean;
    strikethrough?: boolean;
    underline?: boolean;
    code?: boolean;
    color?: string;
  };
}

const notionColorMap: Record<string, string> = {
  gray: 'rgba(120,119,116,1)',
  brown: 'rgba(159,107,83,1)',
  orange: 'rgba(217,115,13,1)',
  yellow: 'rgba(203,145,47,1)',
  green: 'rgba(68,131,97,1)',
  blue: 'rgba(51,126,169,1)',
  purple: 'rgba(144,101,176,1)',
  pink: 'rgba(193,76,138,1)',
  red: 'rgba(212,76,71,1)',
  gray_background: 'rgba(241,241,239,1)',
  brown_background: 'rgba(244,238,238,1)',
  orange_background: 'rgba(251,236,221,1)',
  yellow_background: 'rgba(251,243,219,1)',
  green_background: 'rgba(237,243,236,1)',
  blue_background: 'rgba(231,243,248,1)',
  purple_background: 'rgba(244,240,247,1)',
  pink_background: 'rgba(249,238,243,1)',
  red_background: 'rgba(253,235,236,1)',
  default_background: 'rgba(233,229,227,1)',
};

function isNotionPageLink(href: string): string | null {
  const match = href.match(/^\/([a-f0-9]{32})$/);
  return match ? match[1] : null;
}

/** Replace spaces after short Russian prepositions/conjunctions with non-breaking spaces */
export function applyNbsp(text: string): string {
  // Matches 1-2 letter Russian prepositions/conjunctions followed by a space
  return text.replace(/(^|\s)(в|на|с|к|у|о|и|а|но|не|ни|за|из|от|до|по|об|же|ли|бы|во|со|ко|то|да|я) /gi, '$1$2\u00A0');
}

function extractFigmaUrl(richText: RichText[] | undefined): string | null {
  if (!richText) return null;
  for (const t of richText) {
    if (t.href && t.href.includes('figma.com')) return t.href;
  }
  return null;
}

export const TEXT_OVERRIDES: Record<string, string> = {
  "usability-тесты": "тесты",
  "UX/UI:": "",
  " визуальная концепция, иллюстрации, копирайтинг": "Визуальная концепция, иллюстрации, копирайтинг",
  "UX-исследования: ": "Исследования: ",
  "В\u00a0дизайне придерживаюсь правила: смысл всегда первичен и\u00a0диктует форму, но\u00a0продуманный визуал делает жизнь пользователя лучше, а\u00a0бизнес — эффективнее.": "",
  "Привет! Я\u00a0продуктовый дизайнер с\u00a0сильным бэкграундом в\u00a0графическом и\u00a0информационном дизайне (опыт 5+ лет), умею работать со\u00a0сложным корпоративным сектором и\u00a0с удовольствием изучаю новые сферы.": "Продуктовый дизайнер с\u00a0сильным бэкграундом \nв\u00a0графическом и\u00a0информационном дизайне (опыт 5+ лет). \nРаботала с\u00a0образовательными, IR и\u00a0HR продуктами \nдля\u00a0крупных компаний, включая VK,\n\u00a0Газпром,\u00a0Полюс,\u00a0Магнит и\u00a0ФосАгро.",
  "Проектирую пользовательские сценарии, провожу исследования и превращаю большие объёмы данных в понятные и удобные интерфейсы. Работала с образовательными, корпоративными и цифровыми продуктами для крупных компаний, включая VK, Газпром, Полюс, Магнит и ФосАгро.": "",
  "Моя суперсила: вдумчивый ресерч — я\u00a0люблю общаться с\u00a0людьми, проводить интервью и\u00a0глубоко погружаться в\u00a0задачу.": "",
  "тот кейс я\u00a0еще не\u00a0успела до\u00a0конца оформить, он сыроват": "",
  "🚧\u00a0Э": "",
  " 🚧": "",
  "Однако на\u00a0практике система работает неэффективно. Разовые билеты стоят дорого, а\u00a0выгода комбинированных — непонятна туристам. Из-за отсутствия единой цифровой инфраструктуры популярные музеи переполнены, а\u00a0менее известные пустуют. ": "\n☹️ На\u00a0практике система работает неэффективно. Разовые билеты стоят дорого, а\u00a0выгода комбинированных — непонятна туристам.\n\n🥴 Туристы посещают самые популярные музеи, о\u00a0которых они когда-либо слышали, а\u00a0менее известные музеи пустуют, потому что туристы о\u00a0них не\u00a0знают.\n\n😵\u200d💫 Приложение MuseumPass морально устарело и\u00a0представляет собой кальку с\u00a0сайта.",
  "Также я\u00a0посмотрела как решают эти проблемы другие станы, города и\u00a0музеи: в\u00a0Барселоне, Амстердаме и\u00a0Лондоне. ": "Изучила лучшие международные практики и\u00a0аналогичные решения в\u00a0Барселоне, Амстердаме и\u00a0Лондоне.\n\nНа\u00a0основе собранных инсайтов я\u00a0сформулировала JTBD и\u00a0ключевые продуктовые гипотезы. Они легли в\u00a0основу проектирования пользовательских сценариев, которые закрывают боли туристов и\u00a0решают бизнес-задачи музеев.\n\nНиже представлен подробный разбор ключевых сценариев и\u00a0гипотез, на\u00a0которых они базируются.\n\n\n",
  "Общий userflow приложения:": "",
  "Вот три основных сценария использования:": "",
  "На\u00a0основе полученной информации я\u00a0спроектировала концепт мобильного приложения, которое закрывает боли туристов и\u00a0": "",
  "одновременно решает бизнес-задачи музеев (увеличивает продажи Museum Pass и\u00a0разгружает популярные точки)": "",
  "В\u00a0интервью респонденты жаловались, что им сложно ориентироваться в\u00a0незнакомом городе и\u00a0непонятны названия музеев на\u00a0другом языке. Часто им приходится переключаться между вкладками (сайтом музея с\u00a0адресом или своими записями в\u00a0заметках) и\u00a0навигатором в\u00a0телефоне.": "\nВ\u00a0интервью респонденты жаловались, что им сложно ориентироваться в\u00a0незнакомом городе и\u00a0непонятны названия музеев на\u00a0другом языке. Часто им приходится переключаться между вкладками (сайтом музея с\u00a0адресом или своими записями в\u00a0заметках) и\u00a0навигатором в\u00a0телефоне.",
  "Небольшие интервью с\u00a0туристами у\u00a0мезеев, чтобы узнать, что им больше всего не\u00a0понравилось": "",
  "Я\u00a0провела интервью с\u00a0посетителями музеев как в\u00a0онлайне, так и\u00a0в офлайне — буквально общаясь с\u00a0людьми, стоящими в\u00a0очередях к\u00a0достопримечательностям (на английском и\u00a0русском языках). ": "Я\u00a0поговорила с\u00a0посетителями музеев как в\u00a0онлайне (среди туристов, посещавших музеи и\u00a0достопримечательности Турции хотя бы\u00a0раз за\u00a0последний год), так\u00a0и\u00a0в\u00a0офлайне\u00a0— с\u00a0людьми, стоящими в\u00a0очередях к\u00a0достопримечательностям (на\u00a0английском и\u00a0русском языках) и\u00a0узнала, что раздражает их сильнее всего. ",
  "Для граждан Турции существует годовой абонемент по\u00a0символической цене в\u00a02 доллара, в\u00a0который входят все музеи страны. Они не\u00a0покупают билеты, но\u00a0могут использовать приложение для навигации и\u00a0как аудиогид.": "🇹🇷 Основная аудитория приложения — туристы. Для граждан Турции существует годовой абонемент по\u00a0символической цене в\u00a02 доллара, в\u00a0который входят все музеи страны. Они не\u00a0покупают билеты, но\u00a0могут использовать приложение для навигации и\u00a0как аудиогид.",
  "Аудиогиды доступны на\u00a0личных устройствах посетителей, как до\u00a0посещения, так и\u00a0непосредственно в\u00a0музее.": "Аудиогиды теперь доступны прямо в приложении на\u00a0личных устройствах посетителей, как до\u00a0посещения, так и\u00a0непосредственно в\u00a0музее.",
  "Собрала весь жизненный цикл пользователя в\u00a0одном табе: от\u00a0управления музейной картой и\u00a0сроками её действия до\u00a0планирования будущих маршрутов и\u00a0архива впечатлений.": "Собрала весь цикл в\u00a0одном табе: от\u00a0управления музейной картой и\u00a0сроками её действия до\u00a0планирования будущих маршрутов и\u00a0архива впечатлений.",
  "Большинство значимых исторических объектов и\u00a0музеев Турции имеют общую систему билетов: можно купить разовый вход, а\u00a0можно — выгодные комбинированные карты (Museum Pass) на\u00a03 или 5 дней.": "Большинство значимых исторических объектов и\u00a0музеев Турции имеют общую систему билетов: можно купить разовый вход, а\u00a0можно — выгодные комбинированные карты (Museum Pass) на\u00a0несколько дней.",
  "пользователь хочет в\u00a0отпуск, знает даты и\u00a0бюджет, но\u00a0не знает направление. Текущий поиск Aviasales ориентирован на\u00a0сценарий «я знаю город» и\u00a0не поддерживает этап Discovery, из-за чего пользователи уходят за\u00a0вдохновением в\u00a0соцсети. Проблема сформулирована продакт-лидом на\u00a0основе отзывов пользователей.": "пользователь хочет в\u00a0отпуск, знает даты и\u00a0бюджет, но\u00a0не знает какие есть варианты с\u00a0его вводными. Текущий поиск Aviasales ориентирован на\u00a0сценарий я\u00a0знаю город, в\u00a0который хочу полететь. Если пользователь не\u00a0уверен куда хочет поехать, он\u00a0уходит за\u00a0вдохновением в\u00a0соцсети. ",
  "спроектировать интерфейс поиска ": "спроектировать интерфейс поиска",
  "«Куда угодно»": "",
  "Глава 1: Исследования и\u00a0тесты": "Часть 1:\u00a0Предпроектные исследования",
  "Тесты дали немного новой информации: ": "Что показали тесты:",
  "Глава 2: Ключевые дизайн-решения": "Часть 3: Финальный макет",
  "сделала User Flow, продумала навигацию и\u00a0отрисовала черновые вайрфреймы для логичного поиска музеев и\u00a0покупки.": "сделала User Flow, продумала навигацию и\u00a0отрисовала черновые вайрфреймы.",
  "Предпроектное исследование: ": "До первого прототипа глубоко погрузилась в тему. На карточках кратко рассказала, что мне это дало, а артефакты и более детальный рассказ можно найти по ссылкам.",
  "для точного понимания контекста: какие конкретные проблемы посетителя будем решать.": ": какие конкретные проблемы посетителя будем решать.",
  "Сегментация пользователей": "",
  "2. Выделила на\u00a0их основе JTBD ": "2. Выделила на\u00a0их основе JTBD",
  "интерактивный ии-прототип": "сделан прототип",
  "роверила интерфейс на\u00a0реальных пользователях, собрала фидбек по\u00a0ключевым фичам и\u00a0внесла корректировки.": "роверила интерфейс на\u00a0пользователях, собрала фидбек по\u00a0ключевым фичам и\u00a0внесла корректировки.",
  "\u00a0Физические кассы отнимают огромное количество времени — иногда больше, чем посещение самого музея.": "\u00a0отнимают огромное количество времени — иногда больше, чем посещение самого музея.",
  "Бесконечные очереди.": "Бесконечные очереди",
  "Проблема аудиогидов.": "Проблема аудиогидов:",
  " Помогает оценить расстояние между объектами и\u00a0спланировать логистику дня, фильтруя локации по\u00a0популярности или удаленности — для тех, кто уже в\u00a0городе и\u00a0хочет найти музей рядом.": " Фильтры локации по\u00a0популярности или удаленности — для тех, кто уже в\u00a0городе и\u00a0хочет найти музей рядом.",
  "упрощает навигацию по\u00a0огромному каталогу музеев — для тех, кто ищет вдохновение через подборки и\u00a0категории ": "упрощает навигацию по каталогу музеев — для тех, кто ищет вдохновение через подборки и\u00a0категории ",
  "Отсекла примерно половину JTBD ": "Приоритезация гипотез: после интервью отсекла примерно половину JTBD",
  "Примерно здесь стало понятно, что задачи не\u00a0одна, а\u00a0две: первая — найти идею путешествия и\u00a0прицениться к\u00a0ней, и\u00a0вторая — детально спланировать бюджет и\u00a0поездку. Эти две задачи могут быть сильно разнесены во\u00a0времени. Планирование я\u00a0выделила ": "Стало понятно, что задачи не\u00a0одна, а\u00a0две: первая — найти идею путешествия и\u00a0прицениться к\u00a0ней, и\u00a0вторая — детально спланировать бюджет и\u00a0поездку. Эти две задачи могут быть сильно разнесены во\u00a0времени. Планирование я\u00a0выделила ",
  "Как мы ищем подходящую идею": "Как мы ищем идею",
  "Как мы ищем идею — какие именно фильтры нам нужны и\u00a0их приоритетность при поиске: виза как отсекающий фактор, бюджет на\u00a0поездку, какими категориями оперирует пользователь, когда формирует запрос.": "Как мы ищем идею поезкди\u00a0— какие\u00a0 фильтры нам нужны и\u00a0их приоритетность при поиске: виза как отсекающий фактор, бюджет и другие критерии.",
  "Что нам нужно, чтобы решиться на\u00a0покупку — что входит в\u00a0пак необходимой информации (фотографии, чем заняться, билеты, отели, где объекты находятся на\u00a0карте). Здесь также появился вопрос, насколько люди доверяют ии-контенту.": "Что нам нужно, чтобы решиться на\u00a0покупку — пак необходимой информации (фотографии, чем заняться, билеты, отели). Здесь также появился вопрос, насколько люди доверяют ии-контенту.",
  "Как мы принимаем решение — возможность сохранить поездку целиком (а не\u00a0только билет), чтобы вернуться к\u00a0ней позже, или поделиться идеей с\u00a0друзьями.": "Как мы принимаем решение — какую информацию хотим сохранить на будущее и поделиться с друзьями.",
  "Бюджет и\u00a0сроки поездки взаимосвязаны: в\u00a0голове всегда есть лимит, сколько допустимо потратить на\u00a0короткую поездку, а\u00a0сколько — на\u00a0долгую.": "Бюджет и\u00a0сроки поездки взаимосвязаны:\u00a0всегда есть лимит, сколько можно потратить на\u00a0короткую поездку, а\u00a0сколько — на\u00a0долгую.",
  "Дополнительные материалы (куда сходить, чем известно место) необходимы как на\u00a0этапе до\u00a0покупки билета (помогают решиться на\u00a0покупку), так и\u00a0после — в\u00a0этом случае они помогут увеличить лояльность и\u00a0продажи дополнительных услуг.": "Дополнительные материалы (куда сходить, отзывы) необходимы как на\u00a0этапе до\u00a0покупки билета (помогают решиться на\u00a0покупку), так и\u00a0после.",
  "Критично учитывать фильтры": "Критичные фильтры",
  "Визуал и\u00a0короткие ролики — самый сильный триггер интереса. Также мощный триггер — социальное подкрепление (там были друзья, блогеры).": "Визуал и\u00a0короткие ролики — самый сильный триггер интереса.\u00a0",
  "📌": "\n",
  "Всесторонняя информация о\u00a0направлении, включающая": "Информация о\u00a0направлении:",
  " визуальная концепция, иллюстрации, копирайтинг, маскоты": " визуальная концепция, иллюстрации, копирайтинг",
  "(Time Spent) ": "",
  "(Conversion to Booking Flow) ": "(конверсии в покупку)",
  "Знаковый объект (Landmark)": "Знаковый объект\u00A0",
  "Проблема: ": "\nПроблема: ",
  "Дизайн макетов и\u00A0прототипирование в\u00A0фигме": "Дизайн макетов и\u00A0прототипирование в\u00A0фигме\n\n",
};

function LocalizedText({ text }: { text: string }) {
  const t = useMuseumText();
  return <>{t(text)}</>;
}

function renderRichText(texts: RichText[], onOpenPage?: (pageId: string) => void) {

  if (!texts || texts.length === 0) return null;
  return texts.map((t, i) => {
    let plainText = applyNbsp(t.plain_text);
    
    // Apply text overrides
    if (TEXT_OVERRIDES[plainText]) {
      plainText = TEXT_OVERRIDES[plainText];
    } else {
      // Also check without nbsp in case the source doesn't have them yet
      const withoutNbsp = plainText.replace(/\u00A0/g, ' ');
      for (const [key, value] of Object.entries(TEXT_OVERRIDES)) {
        if (key.replace(/\u00A0/g, ' ') === withoutNbsp) {
          plainText = value;
          break;
        }
      }
    }

    if (plainText === "") return null;

    // Replace leading space with non-breaking space if previous segment is emoji-only
    if (i > 0 && plainText.startsWith(' ')) {
      const prev = texts[i - 1].plain_text;
      const isEmojiOnly = /^\p{Emoji_Presentation}+$/u.test(prev.trim());
      if (isEmojiOnly) {
        plainText = '\u00A0' + plainText.slice(1);
      }
    }

    if (plainText === "глубинные интервью, бенчмаркинг, JTBD и\u00A0гипотезы") {
      plainText = "бенчмаркинг, JTBD и\u00A0глубинные интервью";
    }
    let el: React.ReactNode = <LocalizedText text={plainText} />;
    const a = t.annotations;
    if (a?.bold) el = <strong key={i}>{el}</strong>;
    if (a?.italic) el = <em key={i}>{el}</em>;
    if (a?.strikethrough) el = <s key={i}>{el}</s>;
    if (a?.underline) el = <u key={i}>{el}</u>;
    if (a?.code) el = <code key={i} className="notion-inline-code">{el}</code>;
    if (t.href) {
      const notionPageId = isNotionPageLink(t.href);
      if (notionPageId && onOpenPage) {
        el = (
          <PageHoverPreview key={i} pageId={notionPageId}>
            <button onClick={() => onOpenPage(notionPageId)} className="notion-link notion-link-btn">
              {el}
            </button>
          </PageHoverPreview>
        );
      } else if (notionPageId) {
        el = (
          <PageHoverPreview key={i} pageId={notionPageId}>
            <Link to={`/page/${notionPageId}`} className="notion-link">{el}</Link>
          </PageHoverPreview>
        );
      } else {
        el = <a key={i} href={t.href} target="_blank" rel="noopener noreferrer" className="notion-link">{el}</a>;
      }
    }
    const color = a?.color;
    if (color && color !== 'default') {
      const style: React.CSSProperties = {};
      if (!color.endsWith('_background')) {
        style.color = notionColorMap[color] || undefined;
      }
      if (Object.keys(style).length > 0) {
        return <span key={i} style={style}>{el}</span>;
      }
    }
    return <span key={i}>{el}</span>;
  });
}

function renderIcon(icon: any): React.ReactNode {
  if (!icon) return null;
  if (icon.type === 'emoji') return <span className="notion-callout-icon">{icon.emoji}</span>;
  if (icon.type === 'external') return <img src={icon.external?.url} alt="" className="notion-callout-icon-img" />;
  if (icon.type === 'file') return <img src={icon.file?.url} alt="" className="notion-callout-icon-img" />;
  return null;
}

function getCellBackground(cell: any[]): string | undefined {
  if (!cell || cell.length === 0) return undefined;
  // Check if any segment has a background color
  for (const seg of cell) {
    const color = seg.annotations?.color;
    if (color && color.endsWith('_background') && color !== 'default') {
      return notionColorMap[color];
    }
  }
  return undefined;
}

function renderTableRow(row: any, isHeader: boolean, onOpenPage?: (pageId: string) => void) {
  const cells = row.table_row?.cells || [];
  const Tag = isHeader ? 'th' : 'td';
  return (
    <tr key={row.id}>
      {cells.map((cell: any[], ci: number) => {
        const bg = getCellBackground(cell);
        return (
          <Tag
            key={ci}
            className={isHeader ? "notion-table-header-cell" : "notion-table-cell"}
            style={bg ? { background: bg } : undefined}
          >
            {renderRichText(cell, onOpenPage)}
          </Tag>
        );
      })}
    </tr>
  );
}

export interface NotionRendererProps {
  blocks: any[];
  pages: Record<string, { title: string; blocks: any[]; icon?: any }>;
  onOpenPage?: (pageId: string) => void;
}

const HIDDEN_BLOCK_IDS = new Set<string>([
  '2f8d71bd-b1e0-807c-9ab3-fa79ef56756c', // Aviasales: инсайт про 36%/41% чтения текста
]);

export default function NotionRenderer({ blocks: allBlocks, pages, onOpenPage }: NotionRendererProps) {
  const blocks = (allBlocks || []).filter((b: any) => !HIDDEN_BLOCK_IDS.has(b.id));
  if (!blocks || blocks.length === 0) return null;

  const rendered: React.ReactNode[] = [];
  let i = 0;

  while (i < blocks.length) {
    const block = blocks[i];


    if (block.type === 'bulleted_list_item') {
      const items: any[] = [];
      while (i < blocks.length && blocks[i].type === 'bulleted_list_item') {
        items.push(blocks[i]);
        i++;
      }
      rendered.push(
        <ul key={`ul-${items[0].id}`} className="notion-bulleted-list">
          {items.map((item) => (
            <li key={item.id}>
              {renderRichText(item.bulleted_list_item?.rich_text, onOpenPage)}
              {item.children && <NotionRenderer blocks={item.children} pages={pages} onOpenPage={onOpenPage} />}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    if (block.type === 'numbered_list_item') {
      const items: any[] = [];
      while (i < blocks.length && blocks[i].type === 'numbered_list_item') {
        items.push(blocks[i]);
        i++;
      }
      rendered.push(
        <ol key={`ol-${items[0].id}`} className="notion-numbered-list">
          {items.map((item) => (
            <li key={item.id}>
              {renderRichText(item.numbered_list_item?.rich_text, onOpenPage)}
              {item.children && <NotionRenderer blocks={item.children} pages={pages} onOpenPage={onOpenPage} />}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    rendered.push(renderBlock(block, pages, onOpenPage));
    if (block.id === '2f7d71bd-b1e0-80fe-bb39-e7582ff89089') {
      rendered.push(
        <h1 key={`part2-${block.id}`} className="notion-h1 notion-part-heading"><LocalizedText text="Часть 2: Тесты" /></h1>
      );
    }
    if (block.id === '31ad71bd-b1e0-8073-9e0a-d2becdde6221') {
      rendered.push(<MuseumGoalsPlaque key={`goals-${block.id}`} />);
      rendered.push(<MuseumBeforeAfter key={`ba-${block.id}`} />);
    }
    i++;
  }

  return <>{rendered}</>;
}

function renderBlock(block: any, pages: Record<string, { title: string; blocks: any[]; icon?: any }>, onOpenPage?: (pageId: string) => void) {
  const { type, id } = block;

  switch (type) {
    case 'paragraph': {
      const hasText = block.paragraph?.rich_text?.length > 0;
      // Теги под заголовком кейса (Discovery, UX, UI)
      const paragraphClass = id === '2f8d71bd-b1e0-801e-baab-c5173c218800'
        ? 'notion-paragraph case-tags'
        : 'notion-paragraph';
      // Ссылка на страницу с тестами
      if (id === '318d71bd-b1e0-808c-9cdb-c90746904fff') {
        const testsPageId = '2e0d71bdb1e0806e88cdd2cd1e8a87b2';
        const label = 'Все гипотезы, которые проверялись, и\u00a0целиком выводы по\u00a0тесту собраны здесь.';
        return (
          <div key={id} className="notion-paragraph">
            <p>
              <PageHoverPreview pageId={testsPageId}>
                {onOpenPage ? (
                  <button onClick={() => onOpenPage(testsPageId)} className="notion-link-blue notion-link-btn">
                    📊&nbsp;<LocalizedText text={label} />
                  </button>
                ) : (
                  <Link to={`/page/${testsPageId}`} className="notion-link-blue">📊&nbsp;<LocalizedText text={label} /></Link>
                )}
              </PageHoverPreview>
            </p>
          </div>
        );
      }
      // Check if paragraph contains a Figma link — embed it
      const figmaUrl = extractFigmaUrl(block.paragraph?.rich_text);
      if (figmaUrl) {
        const embedUrl = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(figmaUrl)}`;
        return (
          <div key={id} className="notion-figma-embed">
            <iframe
              src={embedUrl}
              allowFullScreen
              className="notion-figma-iframe"
            />
          </div>
        );
      }
      return (
        <div key={id} className={paragraphClass}>
          {hasText && <p>{renderRichText(block.paragraph?.rich_text, onOpenPage)}</p>}
          {block.children && <NotionRenderer blocks={block.children} pages={pages} onOpenPage={onOpenPage} />}
        </div>
      );
    }
    case 'heading_1':
      return (
        <div key={id}>
          <h1 className="notion-h1">
            {renderRichText(block.heading_1?.rich_text, onOpenPage)}
          </h1>
          {block.children && <NotionRenderer blocks={block.children} pages={pages} onOpenPage={onOpenPage} />}
        </div>
      );
    case 'heading_2':
      return (
        <div key={id}>
          <h2 className="notion-h2">
            {renderRichText(block.heading_2?.rich_text, onOpenPage)}
          </h2>
          {block.children && <NotionRenderer blocks={block.children} pages={pages} onOpenPage={onOpenPage} />}
        </div>
      );
    case 'heading_3':
      return (
        <div key={id}>
          <h3 className="notion-h3">
            {renderRichText(block.heading_3?.rich_text, onOpenPage)}
          </h3>
          {block.children && <NotionRenderer blocks={block.children} pages={pages} onOpenPage={onOpenPage} />}
        </div>
      );
    case 'image': {
      const src = IMAGE_OVERRIDES[id] ?? (block.image?.type === 'file'
        ? block.image.file?.url
        : block.image?.external?.url);
      const caption = block.image?.caption?.map((c: any) => c.plain_text).join('') || '';
      // Selected Aviasales images should stay within content width (not bleed)
      const isContained =
        id === '31ad71bd-b1e0-8000-a4b5-ed77c4b326f4' ||
        id === '31ad71bd-b1e0-80dd-a719-e82ac5b09dc7' ||
        id === '2f9d71bd-b1e0-8016-b602-fa75acbeb945' ||
        id === '2fbd71bd-b1e0-8092-aeb3-f87bb4e95f7f';
      return (
        <figure key={id} className={`notion-image ${isContained ? 'notion-image--contained' : ''}`}>
          <MuseumImage blockId={id} src={src} caption={caption} />
          {caption && <figcaption><LocalizedText text={caption} /></figcaption>}
        </figure>
      );
    }
    case 'child_page': {
      const title = block.child_page?.title || 'Untitled';
      // Скринкаст прототипа — встраиваем видео прямо на страницу
      if (id === '2e0d71bd-b1e0-8000-8fe3-e84d0585b747') {
        return (
          <div key={id} className="notion-video">
            <iframe
              src="https://drive.google.com/file/d/1Nx_KAlu_eq0KsvLul-DNLxp-gIHNppWW/preview"
              allow="autoplay"
              allowFullScreen
              className="notion-video-iframe"
            />
          </div>
        );
      }
      const pageId = id.replace(/-/g, '');
      const pageData = pages[pageId];
      const pageIcon = pageData?.icon;
      const iconEl = pageIcon ? renderIcon(pageIcon) : <span className="notion-page-icon">📄</span>;
      if (onOpenPage) {
        return (
          <PageHoverPreview key={id} pageId={pageId}>
            <button onClick={() => onOpenPage(pageId)} className="notion-child-page">
              {iconEl}
              <span><LocalizedText text={title} /></span>
            </button>
          </PageHoverPreview>
        );
      }
      return (
        <PageHoverPreview key={id} pageId={pageId}>
          <Link to={`/page/${pageId}`} className="notion-child-page">
            {iconEl}
            <span><LocalizedText text={title} /></span>
          </Link>
        </PageHoverPreview>
      );
    }
    case 'divider':
      return <hr key={id} className="notion-divider" />;
    case 'quote':
      return (
        <blockquote key={id} className="notion-quote">
          {renderRichText(block.quote?.rich_text, onOpenPage)}
          {block.children && <NotionRenderer blocks={block.children} pages={pages} onOpenPage={onOpenPage} />}
        </blockquote>
      );
    case 'callout': {
      const icon = block.callout?.icon;
      const isTop5 = id === '31ad71bd-b1e0-80ce-a23a-f30170633a6c';
      const calloutClass = id === '2f7d71bd-b1e0-80fe-bb39-e7582ff89089'
        ? 'notion-callout hypothesis-priority-callout'
        : isTop5
        ? 'notion-callout museum-top5-callout'
        : 'notion-callout';
      return (
        <div key={id} className={calloutClass}>
          {renderIcon(icon)}
          <div className="notion-callout-content">
            {isTop5
              ? <div className="museum-top5-title">{renderRichText(block.callout?.rich_text, onOpenPage)}</div>
              : renderRichText(block.callout?.rich_text, onOpenPage)}
            {block.children && <NotionRenderer blocks={block.children} pages={pages} onOpenPage={onOpenPage} />}
          </div>
        </div>
      );
    }
    case 'code':
      return (
        <pre key={id} className="notion-code-block">
          <code>{block.code?.rich_text?.map((t: any) => t.plain_text).join('')}</code>
        </pre>
      );
    case 'toggle':
      return (
        <details key={id} className="notion-toggle">
          <summary>{renderRichText(block.toggle?.rich_text, onOpenPage)}</summary>
          {block.children && <NotionRenderer blocks={block.children} pages={pages} onOpenPage={onOpenPage} />}
        </details>
      );
    case 'to_do':
      return (
        <div key={id} className="notion-todo">
          <input type="checkbox" checked={block.to_do?.checked} readOnly />
          <span>{renderRichText(block.to_do?.rich_text, onOpenPage)}</span>
        </div>
      );
    case 'table': {
      const rows = block.children || [];
      const hasHeader = block.table?.has_column_header;
      return (
        <div key={id} className="notion-table-wrapper">
          <table className="notion-table">
            {hasHeader && rows.length > 0 && (
              <thead>{renderTableRow(rows[0], true, onOpenPage)}</thead>
            )}
            <tbody>
              {rows.slice(hasHeader ? 1 : 0).map((row: any) => renderTableRow(row, false, onOpenPage))}
            </tbody>
          </table>
        </div>
      );
    }
    case 'table_row':
      return null; // handled by table
    case 'synced_block':
      return block.children ? (
        <div key={id}>
          <NotionRenderer blocks={block.children} pages={pages} onOpenPage={onOpenPage} />
        </div>
      ) : null;
    case 'column_list':
      return (
        <div key={id} className="notion-column-list">
          {block.children?.map((col: any) => renderBlock(col, pages, onOpenPage))}
        </div>
      );
    case 'column':
      return (
        <div key={id} className="notion-column">
          {block.children && <NotionRenderer blocks={block.children} pages={pages} onOpenPage={onOpenPage} />}
        </div>
      );
    case 'video': {
      const videoUrl = block.video?.type === 'file'
        ? block.video.file?.url
        : block.video?.external?.url;
      if (videoUrl?.includes('youtube') || videoUrl?.includes('youtu.be')) {
        const videoId = videoUrl.match(/(?:v=|youtu\.be\/)([^&\s]+)/)?.[1];
        return (
          <div key={id} className="notion-video">
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              allowFullScreen
              className="notion-video-iframe"
            />
          </div>
        );
      }
      // Google Drive — embed as iframe preview (regular <video> can't play Drive URLs)
      const driveMatch = videoUrl?.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([^/?&]+)/);
      if (driveMatch) {
        return (
          <div key={id} className="notion-video">
            <iframe
              src={`https://drive.google.com/file/d/${driveMatch[1]}/preview`}
              allow="autoplay"
              allowFullScreen
              className="notion-video-iframe"
            />
          </div>
        );
      }
      // Vimeo
      const vimeoMatch = videoUrl?.match(/vimeo\.com\/(?:video\/)?(\d+)/);
      if (vimeoMatch) {
        return (
          <div key={id} className="notion-video">
            <iframe
              src={`https://player.vimeo.com/video/${vimeoMatch[1]}`}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="notion-video-iframe"
            />
          </div>
        );
      }
      return (
        <div key={id} className="notion-video">
          <video src={videoUrl} controls className="notion-video-player" />
        </div>
      );
    }
    case 'bookmark': {
      const bmUrl = block.bookmark?.url || '';
      if (bmUrl.includes('figma.com')) {
        const embedUrl = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(bmUrl)}`;
        return (
          <div key={id} className="notion-figma-embed">
            <iframe
              src={embedUrl}
              allowFullScreen
              className="notion-figma-iframe"
            />
          </div>
        );
      }
      return (
        <a key={id} href={bmUrl} target="_blank" rel="noopener noreferrer" className="notion-bookmark">
          {bmUrl}
        </a>
      );
    }
    default:
      return null;
  }
}

// Modal component for displaying child pages as popups
export function SubpageModal({ 
  pageId, 
  pages, 
  onClose 
}: { 
  pageId: string; 
  pages: Record<string, { title: string; blocks: any[]; icon?: any }>; 
  onClose: () => void;
}) {
  const t = useMuseumText();
  const page = pages[pageId];
  const [nestedPageId, setNestedPageId] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (!page) {
    return (
      <div className="notion-modal-overlay" onClick={onClose}>
        <div className="notion-modal" onClick={(e) => e.stopPropagation()}>
          <div className="notion-modal-actions">
            <button className="notion-modal-close" onClick={onClose}>✕</button>
          </div>
          <p className="notion-paragraph">{t("Страница не найдена.")}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={`notion-modal-overlay ${isFullscreen ? 'notion-modal-overlay--fullscreen' : ''}`} onClick={onClose}>
        <div className={`notion-modal ${isFullscreen ? 'notion-modal--fullscreen' : ''}`} onClick={(e) => e.stopPropagation()}>
          <div className="notion-modal-actions">
            <button
              className="notion-modal-action-btn"
              onClick={() => setIsFullscreen(!isFullscreen)}
              title={t(isFullscreen ? 'Уменьшить' : 'На весь экран')}
            >
              {isFullscreen ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <polyline points="6,1 6,6 1,6" /><polyline points="10,15 10,10 15,10" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <polyline points="1,6 1,1 6,1" /><polyline points="15,10 15,15 10,15" />
                </svg>
              )}
            </button>
            <button className="notion-modal-action-btn" onClick={onClose}>✕</button>
          </div>
          <h1 className="notion-page-title">{t(page.title)}</h1>
          <NotionRenderer blocks={page.blocks} pages={pages} onOpenPage={setNestedPageId} />
        </div>
      </div>
      {nestedPageId && (
        <SubpageModal pageId={nestedPageId} pages={pages} onClose={() => setNestedPageId(null)} />
      )}
    </>
  );
}
