import { useEffect, useState } from "react";
import { useLang } from "@/i18n/lang";
import { Link } from "react-router-dom";
import { MousePointer2, Star, ZoomIn } from "lucide-react";
import ImageLightbox from "@/components/ImageLightbox";
import VicvZoom, { type ZoomItem } from "@/components/VicvZoom";
import headerImg from "@/assets/vicv/top-header.png.asset.json";
import coverImg from "@/assets/vicv/task-screens.png.asset.json";
import audienceImg from "@/assets/vicv/audience-v3.png.asset.json";
import beforeUxImg from "@/assets/vicv/before-ux.png.asset.json";
import beforeSliderImg from "@/assets/vicv/before-slider.png.asset.json";
import researchInterviewsCover from "@/assets/vicv/research-interviews.png.asset.json";
import afterTestImg from "@/assets/vicv/after-test-3.png.asset.json";
import feedBeforeAfterImg from "@/assets/vicv/feed-before-after.png.asset.json";
import vicvNextEmployer from "@/assets/vicv/vicv-next-employer.png.asset.json";
import vicvNextCandidate from "@/assets/vicv/vicv-next-candidate.png.asset.json";

import benchCover from "@/assets/vicv/bench-cover.png.asset.json";
import zoomersCover from "@/assets/vicv/zoomers-cover.png.asset.json";

import candidateSchemeImg from "@/assets/vicv/flow-scheme-candidate.png.asset.json";
import employerSchemeImg from "@/assets/vicv/flow-scheme-employer.png.asset.json";
import employer1 from "@/assets/vicv/employer-1.png.asset.json";
import employer2 from "@/assets/vicv/employer-2.png.asset.json";
import employer3 from "@/assets/vicv/employer-3.png.asset.json";
import employer4 from "@/assets/vicv/employer-4.png.asset.json";
import employer5 from "@/assets/vicv/employer-5.png.asset.json";

import candidate2 from "@/assets/vicv/candidate-2.png.asset.json";
import candidate3 from "@/assets/vicv/candidate-3.png.asset.json";
import candidate4 from "@/assets/vicv/candidate-4.png.asset.json";
import candidate5a from "@/assets/vicv/candidate-5a.png.asset.json";
import candidate5b from "@/assets/vicv/candidate-5b.png.asset.json";
import candidate6 from "@/assets/vicv/candidate-6.png.asset.json";
import candidate7 from "@/assets/vicv/candidate-7.png.asset.json";
import candidateProfileVideo from "@/assets/vicv/personal-page-motion.mp4.asset.json";
import onboardingVideo from "@/assets/vicv/vicv-onboarding-phone.mp4.asset.json";

const EMPLOYER_SCREENS = [
  employer1.url,
  employer2.url,
  employer3.url,
  employer4.url,
  employer5.url,
];

const CANDIDATE_SCREENS = [
  candidate2.url,
  candidate3.url,
  candidate4.url,
  candidate5a.url,
  candidate5b.url,
  candidate6.url,
  candidate7.url,
];



const scrollToId = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

const RESULTS: { text: string; target: string }[] = [
  { text: "Провела исследования и\u00a0UX-тестирования, сформировала гипотезы", target: "vicv-research" },
  {
    text: "Спроектировала сценарии для\u00a02 ролей\n\n\nРазделила сложный онбординг для\u00a0соискателей на\u00a0последовательные фазы: ценность → персонализация → инвестиция.\nСвели ручной ввод к минимуму с помощью смарт-фильтров и AI-автозаполнения.\nРазбили флоу лёгкими информационными паузами и экранами успеха (success screens).",
    target: "vicv-solutions",
  },
  { text: "Придумала и\u00a0отрисовала информационные экраны онбординга", target: "vicv-comm" },
  { text: "Инициировала внедрение AI-инструментов", target: "vicv-ai" },
  { text: "Инициировала установку сбора метрик", target: "vicv-metrics" },
];

const AUDIT_PROBLEMS = [
  "Длинные монотонные текстовые формы регистрации приводили к\u00a0высокому drop-off на\u00a0первых же\u00a0экранах: пользователи не\u00a0понимают, что\u00a0делать, если на\u00a0экране 2\u00a0и\u00a0более кнопок, и\u00a0теряются, если форма занимает больше одного экрана\u00a0— ищут ошибку в\u00a0заполнении, а\u00a0не\u00a0листают дальше.",
  "Пользователи не\u00a0понимают главного отличия продукта от\u00a0конкурентов.",
  "Пользователи не\u00a0видят кнопку записи видеовизитки (она\u00a0была в\u00a0конце профиля, а\u00a0не в\u00a0анкете).",
];

interface ResearchCard {
  tag: string;
  title: string;
  points: string[];
  note?: string;
  to?: string;
  cover?: string;
}

const RESEARCH_CARDS_RU: ResearchCard[] = [
  {
    tag: "Бенчмаркинг",
    title: "Проанализировала онбординг 19\u00a0мобильных приложений из\u00a0healthtech, dating, fintech и\u00a0других сфер, чтобы найти повторяющиеся паттерны и\u00a0удачные решения.",
    points: [
      "Вовлекать постепенно: сначала показать пользователю ценность сервиса, затем предложить персонализацию и\u00a0только после этого запрашивать обязательные данные.",
      "Сокращать ручной ввод: там, где возможно, предлагать автозаполнение, чтобы прохождение анкеты требовало меньше усилий.",
      "Не\u00a0превращать анкету в\u00a0сплошной бланк: чередовать вопросы с\u00a0визуальными паузами и\u00a0короткими мотивирующими сообщениями.",
    ],
    to: "/case/vicv/benchmarking",
    cover: benchCover.url,
  },
  {
    tag: "Глубинные интервью",
    title: "Поговорила с\u00a027 работодателями\u00a0— владельцами ресторанов и\u00a0кафе, HR сетевых ресторанов и\u00a0отелей.",
    points: [
      "За\u00a0кандидата нужно бороться быстро. Соискатели откликаются сразу в\u00a0десятки мест. У\u00a0работодателя есть около 24–48 часов, чтобы связаться с\u00a0человеком и\u00a0пригласить его на\u00a0интервью.",
      "В\u00a0HoReCa важны навыки общения. Меню и\u00a0рабочим процессам можно обучить, а\u00a0эмпатию и\u00a0стрессоустойчивость сложно оценить по\u00a0резюме. Поэтому работодатели хотят как можно раньше увидеть, как кандидат говорит и\u00a0ведёт себя.",
      "Текстовое резюме не\u00a0показывает навыки общения. Рекрутеры тратят время на\u00a0собеседования с\u00a0кандидатами, которым не\u00a0подходят задачи должности: активно общаться с\u00a0гостями, предлагать блюда или услуги и\u00a0уверенно вести разговор.",
    ],
    to: "/case/vicv/horeca",
    cover: researchInterviewsCover.url,
  },
  {
    tag: "Открытые исследования",
    title: "Изучили открытые исследования о\u00a0том, как зумеры ищут работу",
    points: [
      "Соискатели ожидают от\u00a0интерфейса простого пути и\u00a0быстрого отклика на\u00a0свои действия.",
      "Работу чаще ищут со\u00a0смартфона: просматривают вакансии на\u00a0площадках и\u00a0настраивают поиск под\u00a0свои пожелания.",
      "В\u00a0вакансии им\u00a0важны понятный график, быстрый ответ работодателя и\u00a0ощущение того, какая команда стоит за\u00a0объявлением.",
    ],
    to: "/case/vicv/zoomers",
    cover: zoomersCover.url,
  },
];

const RESEARCH_CARDS_EN: ResearchCard[] = [
  {
    tag: "Benchmarking",
    title: "I analyzed onboarding in 19 mobile apps from healthtech, dating, fintech, and other fields to find recurring patterns and successful solutions.",
    points: [
      "Engage gradually: show the service’s value first, then offer personalization, and only then ask for required data.",
      "Reduce manual input: offer autofill wherever possible so the questionnaire takes less effort.",
      "Don’t turn the questionnaire into a solid form: alternate questions with visual pauses and short motivating messages.",
    ],
    to: "/case/vicv/benchmarking",
    cover: benchCover.url,
  },
  {
    tag: "In-depth interviews",
    title: "I talked to 27 employers — restaurant and café owners, HR at restaurant and hotel chains.",
    points: [
      "Candidates must be won quickly. They apply to dozens of places at once; an employer has about 24–48 hours to contact them and invite them to an interview.",
      "Communication skills matter in HoReCa. Menus and processes can be taught, but empathy and stress resistance are hard to judge from a CV. So employers want to see how a candidate speaks and behaves as early as possible.",
      "A text CV doesn’t show communication skills. Recruiters waste time interviewing candidates who don’t fit the role’s tasks: actively talking to guests, recommending dishes or services, and holding a confident conversation.",
    ],
    to: "/case/vicv/horeca",
    cover: researchInterviewsCover.url,
  },
  {
    tag: "Desk research",
    title: "We studied open research on how Gen Z looks for work",
    points: [
      "Candidates expect a simple path and quick feedback on their actions.",
      "They mostly search on smartphones: browsing listings on job platforms and tailoring search to their preferences.",
      "In a listing they value a clear schedule, a quick employer response, and a sense of the team behind it.",
    ],
    to: "/case/vicv/zoomers",
    cover: zoomersCover.url,
  },
];

const EXPECTATIONS_RU: [string, string, string][] = [
  ["Прозрачная оплата", "Кандидат должен понимать, стоит ли откликаться, до записи видео", "Обязательное поле «ставка/зарплата», валюта, gross/net, чаевые, бонусы, оплата переработок"],
  ["Предсказуемый график", "Для HoReCa гибкость очень важна ", "Смены, часы в неделю, вечерние/ночные смены, выходные, дата старта, сезонность"],
  ["Быстрый ответ", "«Молчание» работодателя разрушает доверие к сервису", "Статусы отклика, срок ответа, автонапоминание работодателю, автозакрытие вакансии"],
  ["Атмосфера и команда", "Кандидат выбирает не только должность, но и среду", "Видео от работодателя, фото рабочего места, описание команды, языка общения и стиля сервиса"],
  ["Рост и обучение", "Особенно важно для первых ролей и перехода в профессию", "Бейджи «обучаем с нуля», наставник, оплачиваемая стажировка, карьерный трек"],
  ["Безопасность и права", "Особенно критично для мигрантов, студентов и сезонных работников", "Тип договора, легальность оформления, право на работу, жильё, питание, страховка, контакты поддержки"],
];

const EXPECTATIONS_EN: [string, string, string][] = [
  ["Transparent pay", "Candidates need to know whether applying is worthwhile before recording a video", "Mandatory salary or rate, currency, gross/net, tips, bonuses, overtime pay"],
  ["Predictable schedule", "Flexibility matters enormously in HoReCa", "Shifts, weekly hours, evenings and nights, days off, start date, seasonality"],
  ["Fast response", "Employer silence destroys trust in the platform", "Application status, response deadline, automatic reminders, automatic listing closure"],
  ["Atmosphere and team", "Candidates choose an environment, not only a role", "Employer video, workplace photos, team, working language, service style"],
  ["Growth and training", "Especially important for entry-level roles and career transitions", "Training-from-scratch badges, mentoring, paid trial shifts, career paths"],
  ["Safety and rights", "Critical for migrants, students, and seasonal workers", "Contract type, legal employment, right to work, housing, meals, insurance, support contacts"],
];

function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="vicv-numlist">
      {items.map((t, i) => (
        <li key={i} className="vicv-numlist__item">
          <span className="vicv-numlist__num">{i + 1}</span>
          <span>{t}</span>
        </li>
      ))}
    </ol>
  );
}

function BeforeAfterTabs({ before, after, isEn }: { before: string; after: string; isEn: boolean }) {
  const [tab, setTab] = useState<"before" | "after">("after");
  return (
    <div className="vicv-ba">
      <div className="vicv-ba__tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === "before"} className={`vicv-ba__tab${tab === "before" ? " is-active" : ""}`} onClick={() => setTab("before")}>
          {isEn ? "Before — old version" : "Было — старая версия"}
        </button>
        <button type="button" role="tab" aria-selected={tab === "after"} className={`vicv-ba__tab${tab === "after" ? " is-active" : ""}`} onClick={() => setTab("after")}>
          {isEn ? "After — new version" : "Стало — новая версия"}
        </button>
      </div>
      <img
        src={tab === "before" ? before : after}
        alt={tab === "before" ? (isEn ? "ViCV screens before the redesign" : "Экраны ViCV до редизайна") : (isEn ? "ViCV screens after the redesign" : "Экраны ViCV после редизайна")}
      />
    </div>
  );
}

type Priority = "high" | "mid" | "low";

type Hypothesis = { name: string; text: string; sticker: string; level: Priority };

const HYPOTHESIS_GROUPS: { title: string; items: Hypothesis[] }[] = [
  {
    title: "Общий онбординг: глобальные гипотезы",
    items: [
      {
        name: "Ценностный онбординг на\u00a0старте",
        text: "Если добавить вводные экраны ценности в\u00a0самом начале флоу, то\u00a0пользователи будут лучше понимать уникальность продукта и\u00a0его отличия от\u00a0конкурентов, что\u00a0снизит процент удаления приложения на\u00a0первом этапе.",
        sticker: "Средний приоритет: пользователь переходит с\u00a0лендинга или\u00a0из соцсетей и\u00a0должен сразу считать, зачем он\u00a0здесь.",
        level: "mid",
      },
      {
        name: "Один экран — один вопрос",
        text: "Если разбить длинные формы со\u00a0множеством полей на\u00a0простые экраны с\u00a0одним вопросом или\u00a0действием, то\u00a0скорость прохождения флоу увеличится.",
        sticker: "Критически важно: на\u00a0первых тестах пользователи терялись и\u00a0не понимали сложные экраны с\u00a0несколькими разнородными вопросами.",
        level: "high",
      },
      {
        name: "Промежуточные экраны успеха",
        text: "Если внедрить промежуточный success-экран после настройки параметров поиска, то\u00a0переход к\u00a0заполнению личных данных будет восприниматься лояльнее.",
        sticker: "Средний приоритет, но\u00a0делаем: такие экраны дают важную обратную связь и\u00a0подкрепляют действия пользователя. Даже удлиняя флоу, они сохраняют мотивацию дойти до\u00a0конца.",
        level: "mid",
      },
    ],
  },
  {
    title: "Флоу соискателя (Candidate Flow)",
    items: [
      {
        name: "Двухэтапный флоу соискателя",
        text: "Если разделить онбординг соискателя на\u00a0две логические части (кастомизация поиска ➔ заполнение анкеты), то\u00a0конверсия в\u00a0заполненный профиль вырастет.",
        sticker: "Высокий приоритет: тесты показали, что\u00a0необходимость сразу отвечать на\u00a0много вопросов утомляет. Пользователь должен сначала настроить поиск под\u00a0себя (инвестировать время), чтобы понять ценность заполнения профиля.",
        level: "high",
      },
      {
        name: "Подготовка к\u00a0записи видеовизитки",
        text: "Если показывать информационный экран с\u00a0подсказками, сценарием и\u00a0объяснением ценности видеовизитки перед этапом её\u00a0записи, доля записанных видео вырастет.",
        sticker: "Высокий приоритет: наше УТП. Сейчас шаг записи никак не\u00a0объясняется, из-за чего у\u00a0пользователей возникает страх перед камерой и\u00a0когнитивная нагрузка.",
        level: "high",
      },
      {
        name: "Автоподбор тегов в\u00a0опыте работы",
        text: "Если заменить ручной ввод обязанностей в\u00a0опыте работы на\u00a0интерактивные теги-подсказки, профиль будет заполняться быстрее.",
        sticker: "Высокий приоритет: пользователи ленились писать длинные тексты с\u00a0мобильной клавиатуры. Теги позволят описать опыт в\u00a0несколько тапов.",
        level: "high",
      },
      {
        name: "Структурирование карточки соискателя",
        text: "Если в\u00a0итоговой карточке соискателя визуально разделить блоки «Что я\u00a0ищу» и\u00a0«Мои навыки/информация», то\u00a0это сократит время на\u00a0первичный скрининг.",
        sticker: "Высокий приоритет: карточка\u00a0— это лицо кандидата. Чем быстрее работодатель считает нужные ему\u00a0данные (вайб, опыт, навыки), тем\u00a0быстрее он\u00a0примет решение о\u00a0найме.",
        level: "high",
      },
      {
        name: "Сокращение фильтров при\u00a0поиске первой вакансии",
        text: "Если мы\u00a0уберём экран зарплатных ожиданий на\u00a0этапе MVP и\u00a0расширим географию поиска на\u00a0карте, то\u00a0соискатели будут быстрее находить первую работу.",
        sticker: "Средний приоритет: будем проверять на\u00a0пользователях через отзывы и\u00a0метрики.",
        level: "mid",
      },
    ],
  },
  {
    title: "Флоу работодателя (Employer Flow)",
    items: [
      {
        name: "AI-автозаполнение для\u00a0бизнеса",
        text: "Если мы\u00a0внедрим AI-помощника для\u00a0автоматического заполнения профиля работодателя на\u00a0основе открытых данных (его\u00a0сайта или\u00a0соцсетей), то\u00a0конверсия в\u00a0завершение профиля вырастет.",
        sticker: "Низкий приоритет: идея всем понравилась, но\u00a0для MVP её\u00a0отложили, так как\u00a0на старте за\u00a0каждым работодателем закреплён персональный менеджер для\u00a0ручной помощи.",
        level: "low",
      },
    ],
  },
];


const METRICS: { title: string; items: { name: string; text: string; main?: boolean }[] }[] = [
  {
    title: "Общие метрики воронки",
    items: [
      {
        name: "Onboarding Completion Rate",
        text: "Процент пользователей, начавших регистрацию и\u00a0успешно завершивших её (дошедших до\u00a0финального экрана успеха).",
        main: true,
      },
      {
        name: "Drop-off Rate per Screen",
        text: "Процент пользователей, покинувших приложение на\u00a0каждом конкретном шаге. Помогает выявить «бутылочные горлышки» интерфейса.",
      },
      {
        name: "Time to Complete / Time-on-Screen",
        text: "Среднее время на\u00a0весь онбординг и\u00a0на каждый экран в\u00a0отдельности: аномально долгое время указывает на\u00a0запутанный UI.",
      },
    ],
  },
  {
    title: "Метрики соискателя",
    items: [
      {
        name: "Activation Rate",
        text: "Доля соискателей, совершивших первый отклик в\u00a0течение 24–48 часов после онбординга.",
      },
      {
        name: "Video Skip Rate",
        text: "Какая доля кандидатов нажимает «I’ll do it later» на\u00a0этапе записи 30-секундного видео. Помогает оценить сложность этого шага.",
      },
      {
        name: "Input Validation Error Rate",
        text: "Как часто соискатели сталкиваются с\u00a0ошибками валидации при\u00a0вводе имени, даты рождения или\u00a0прохождении SMS-авторизации.",
      },
    ],
  },
  {
    title: "Метрики работодателя",
    items: [
      {
        name: "Activation Rate",
        text: "Доля работодателей, опубликовавших первую вакансию в\u00a0течение 24–48 часов после онбординга.",
      },
      {
        name: "Photo Upload Conversion Rate",
        text: "Успешность прохождения экрана загрузки фотографий: не\u00a0отваливаются ли\u00a0работодатели из-за отсутствия нужных файлов в\u00a0галерее телефона.",
      },
      {
        name: "AI Autofill Adoption & Correction Rate",
        text: "Доля работодателей, выбравших автозаполнение профиля через AI вместо ручного ввода, и\u00a0то, как часто они правят подставленные данные. Показывает востребованность и\u00a0качество автозаполнения.",
      },
    ],
  },
];


const EN_TEXT: Record<string, string> = {
  "Провела исследования и UX-тестирования, сформировала гипотезы": "Conducted research and UX testing, formed hypotheses",
  "Придумала и отрисовала информационные экраны онбординга": "Designed and illustrated onboarding informational screens",
  "Инициировала внедрение AI-инструментов": "Initiated adoption of AI tools",
  "Инициировала установку сбора метрик": "Initiated setup of metrics tracking",
  "Пользователи не понимают главного отличия продукта от конкурентов.": "Users did not understand how the product differed from competitors.",
  "Пользователи не видят кнопку записи видеовизитки (она была в конце профиля, а не в анкете).": "Users did not notice the video-introduction button because it was at the end of the profile rather than in the form.",
  "Бенчмаркинг": "Benchmarking",
  "Анализ онбординга 19 мобильных приложений из разных индустрий": "Onboarding audit of 19 mobile apps across industries",
  "Глубинные интервью": "In-depth interviews",
  "Глубинки с работодателями: ключевые боли владельцев ресторанов и HR сетей": "Employer interviews: key pain points of restaurant owners and chain HR teams",
  "Открытые исследования": "Desk research",
  "Портрет соискателя: как зумеры ищут работу": "Candidate persona: how Gen Z looks for jobs",
  "Общий онбординг: глобальные гипотезы": "General onboarding: global hypotheses",
  "Флоу соискателя (Candidate Flow)": "Candidate flow",
  "Флоу работодателя (Employer Flow)": "Employer flow",
  "Ценностный онбординг на старте": "Value-first onboarding",
  "Один экран — один вопрос": "One screen — one question",
  "Промежуточные экраны успеха": "Intermediate success screens",
  "Двухэтапный флоу соискателя": "Two-stage candidate flow",
  "Подготовка к записи видеовизитки": "Preparing users to record a video introduction",
  "Автоподбор тегов в опыте работы": "Suggested tags for work experience",
  "Структурирование карточки соискателя": "Structuring the candidate card",
  "Сокращение фильтров при поиске первой вакансии": "Fewer filters in the first job search",
  "AI-автозаполнение для бизнеса": "AI autofill for businesses",
  "Общие метрики воронки": "Overall funnel metrics",
  "Метрики соискателя": "Candidate metrics",
  "Метрики работодателя": "Employer metrics",
  "Длинные монотонные текстовые формы регистрации приводили к высокому drop-off на первых же экранах: пользователи не понимают, что делать, если на экране 2 и более кнопок, и теряются, если форма занимает больше одного экрана — ищут ошибку в заполнении, а не листают дальше.": "Long, monotonous registration forms caused high drop-off on the first screens: users did not know what to do when a screen had two or more buttons, and got lost when a form extended beyond one screen.",
  "Чтобы снизить когнитивную нагрузку, важно вести пользователя по пути постепенного вовлечения (ценность → персонализация → регистрация). Любую рутину ручного ввода следует заменять автозаполнением, а сам опросник разбавлять информационными, мотивационными паузами: визуально разнообразными экранами.": "To reduce cognitive load, guide users through gradual engagement: value → personalization → registration. Replace manual input with autofill wherever possible, and break up the questionnaire with visually varied informational and motivational pauses.",
  "Самых больших проблем три: очень большая текучка — найм идет постоянно; кандидаты часто не умеют общаться (а в HoReCa это критически важно) или вовсе не доходят до интервью.\n\n Для исследования соискателей мы заказали исследование у агентства в стране первого запуска, оно пока неготово.": "Three major problems emerged: extremely high turnover means hiring never stops; candidates often lack communication skills, which are critical in HoReCa, or never make it to the interview.\n\nWe commissioned candidate research from an agency in the first launch country; it is still in progress.",
  "Пользователи привыкли к быстрому потреблению контента (вайб TikTok) и ожидают от интерфейсов лёгкости и мгновенного вознаграждения. Ищут работу в основном со смартфонов через job-борды, соцсети, приложения и рекомендации. Они ждут зарплату и график в вакансии, быстрый ответ, уважение к личному времени и нормальную команду.": "Users are accustomed to fast content consumption and expect interfaces to feel effortless and rewarding. They job-hunt mainly on smartphones through job boards, social media, apps, and referrals. They expect salary and schedule details, a quick response, respect for their time, and a healthy team culture.",
  "Если добавить вводные экраны ценности в самом начале флоу, то пользователи будут лучше понимать уникальность продукта и его отличия от конкурентов, что снизит процент удаления приложения на первом этапе.": "Adding introductory value screens at the start should help users understand the product's uniqueness and reduce early-stage uninstalls.",
  "Средний приоритет: пользователь переходит с лендинга или из соцсетей и должен сразу считать, зачем он здесь.": "Medium priority: users arrive from a landing page or social media and need to understand immediately why they are here.",
  "Если разбить длинные формы со множеством полей на простые экраны с одним вопросом или действием, то скорость прохождения флоу увеличится.": "Breaking long multi-field forms into simple screens with one question or action should speed up flow completion.",
  "Критически важно: на первых тестах пользователи терялись и не понимали сложные экраны с несколькими разнородными вопросами.": "Critical: early tests showed that users got lost on complex screens combining several unrelated questions.",
  "Если внедрить промежуточный success-экран после настройки параметров поиска, то переход к заполнению личных данных будет восприниматься лояльнее.": "Adding a success screen after configuring search parameters should make personal-data entry feel more natural.",
  "Средний приоритет, но делаем: такие экраны дают важную обратную связь и подкрепляют действия пользователя. Даже удлиняя флоу, они сохраняют мотивацию дойти до конца.": "Medium priority, but worth doing: these screens provide important feedback. Even though they lengthen the flow, they sustain motivation to finish.",
  "Если разделить онбординг соискателя на две логические части (кастомизация поиска ➔ заполнение анкеты), то конверсия в заполненный профиль вырастет.": "Splitting candidate onboarding into search customization and profile completion should increase completed-profile conversion.",
  "Высокий приоритет: тесты показали, что необходимость сразу отвечать на много вопросов утомляет. Пользователь должен сначала настроить поиск под себя (инвестировать время), чтобы понять ценность заполнения профиля.": "High priority: tests showed that answering many questions upfront is tiring. Users should first tailor their search before seeing the value of completing a profile.",
  "Если показывать информационный экран с подсказками, сценарием и объяснением ценности видеовизитки перед этапом её записи, доля записанных видео вырастет.": "Showing tips, a script, and the value of the video introduction before recording should increase video completion.",
  "Высокий приоритет: наше УТП. Сейчас шаг записи никак не объясняется, из-за чего у пользователей возникает страх перед камерой и когнитивная нагрузка.": "High priority: this is our USP. The recording step was not explained, causing camera anxiety and cognitive load.",
  "Если заменить ручной ввод обязанностей в опыте работы на интерактивные теги-подсказки, профиль будет заполняться быстрее.": "Replacing manual entry of job duties with suggested tags should speed up profile completion.",
  "Высокий приоритет: пользователи ленились писать длинные тексты с мобильной клавиатуры. Теги позволят описать опыт в несколько тапов.": "High priority: users were reluctant to type long text on mobile. Tags let them describe experience in a few taps.",
  "Если в итоговой карточке соискателя визуально разделить блоки «Что я ищу» и «Мои навыки/информация», то это сократит время на первичный скрининг.": "Separating ‘What I am looking for’ and ‘My skills and information’ in the candidate card should shorten initial screening time.",
  "Высокий приоритет: карточка — это лицо кандидата. Чем быстрее работодатель считает нужные ему данные (вайб, опыт, навыки), тем быстрее он примет решение о найме.": "High priority: the card is the candidate's face. The faster an employer reads relevant data, the faster they can decide.",
  "Если мы уберём экран зарплатных ожиданий на этапе MVP и расширим географию поиска на карте, то соискатели будут быстрее находить первую работу.": "Removing salary expectations at MVP stage and widening the map search area should help candidates find their first job faster.",
  "Средний приоритет: будем проверять на пользователях через отзывы и метрики.": "Medium priority: to be validated through user feedback and metrics.",
  "Если мы внедрим AI-помощника для автоматического заполнения профиля работодателя на основе открытых данных (его сайта или соцсетей), то конверсия в завершение профиля вырастет.": "Adding an AI assistant that fills the employer profile from public data should increase profile-completion conversion.",
  "Низкий приоритет: идея всем понравилась, но для MVP её отложили, так как на старте за каждым работодателем закреплён персональный менеджер для ручной помощи.": "Low priority: deferred for MVP because each employer initially has a dedicated manager for hands-on help.",
  "Процент пользователей, начавших регистрацию и успешно завершивших её (дошедших до финального экрана успеха).": "Share of users who started registration and completed it successfully.",
  "Процент пользователей, покинувших приложение на каждом конкретном шаге. Помогает выявить «бутылочные горлышки» интерфейса.": "Share of users who left the app at each step. Helps identify UI bottlenecks.",
  "Среднее время на весь онбординг и на каждый экран в отдельности: аномально долгое время указывает на запутанный UI.": "Average time spent on onboarding and each screen; unusually long times signal confusing UI.",
  "Доля соискателей, совершивших первый отклик в течение 24–48 часов после онбординга.": "Share of candidates who submitted their first application within 24–48 hours of onboarding.",
  "Какая доля кандидатов нажимает «I’ll do it later» на этапе записи 30-секундного видео. Помогает оценить сложность этого шага.": "Share of candidates who tap ‘I’ll do it later’ at the video step.",
  "Как часто соискатели сталкиваются с ошибками валидации при вводе имени, даты рождения или прохождении SMS-авторизации.": "How often candidates encounter validation errors while entering details or completing SMS verification.",
  "Доля работодателей, опубликовавших первую вакансию в течение 24–48 часов после онбординга.": "Share of employers who published their first listing within 24–48 hours of onboarding.",
  "Успешность прохождения экрана загрузки фотографий: не отваливаются ли работодатели из-за отсутствия нужных файлов в галерее телефона.": "Completion rate of the photo-upload screen.",
  "Доля работодателей, выбравших автозаполнение профиля через AI вместо ручного ввода, и\u00a0то, как часто они правят подставленные данные. Показывает востребованность и\u00a0качество автозаполнения.": "Share of employers who chose AI profile autofill instead of manual entry, and how often they corrected the data AI filled. Shows both the uptake and the quality of autofill.",
  "Спроектировала сценарии для 2 ролей\n\n\nРазделила сложный онбординг для соискателей на последовательные фазы: ценность → персонализация → инвестиция.\nСвели ручной ввод к минимуму с помощью смарт-фильтров и AI-автозаполнения.\nРазбили флоу лёгкими информационными паузами и экранами успеха (success screens).": "Designed flows for 2 user roles\n\n\nSplit complex candidate onboarding into phases: value → personalization → investment.\nReduced manual input with smart filters and AI autofill.\nPaced the flow with informational breaks and success screens.",
};

function translateData<T>(value: T): T {
  if (typeof value === "string") return (EN_TEXT[value] ?? value) as T;
  if (Array.isArray(value)) return value.map(translateData) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translateData(item)])) as T;
  }
  return value;
}

export default function VicvCase() {
  const { lang } = useLang();
  const isEn = lang === "en";
  const results = isEn ? translateData(RESULTS) : RESULTS;
  const auditProblems = isEn ? translateData(AUDIT_PROBLEMS) : AUDIT_PROBLEMS;
  const researchCards = isEn ? RESEARCH_CARDS_EN : RESEARCH_CARDS_RU;
  const [benchCard, interviewsCard, zoomersCard] = researchCards;
  const hypothesisGroups = isEn ? translateData(HYPOTHESIS_GROUPS) : HYPOTHESIS_GROUPS;
  const metrics = isEn ? translateData(METRICS) : METRICS;
  const keyResults = isEn
    ? [
        { title: "Employers", tag: "↓ Filling time decreased", text: "Introduced AI-assisted profile filling → filling time dropped from 3 minutes to less than 1 minute." },
        { title: "Candidates", tag: "↑ Registration share increased", text: "People first set search parameters and get value from the service, then fill in their profile → the share of those who completed the profile among those who started grew by +27 p. p." },
        { title: "Video introduction", tag: "↑ Video introduction share increased", text: "Added short tips and built video recording into profile filling → the share of candidates who recorded a video at first registration grew by XX%." },
      ]
    : [
        { title: "Работодатели", tag: "↓ Снизилось время заполнения", text: "Внедрила заполнение профиля с\u00a0помощью AI → время заполнения сократилось с\u00a03\u00a0минут до\u00a0менее чем 1\u00a0минуты." },
        { title: "Соискатели", tag: "↑ Увеличилась доля завершенных регистраций", text: "Сначала человек задаёт параметры поиска и\u00a0получает пользу от\u00a0сервиса, затем заполняет свой профиль → доля завершивших профиль среди начавших его\u00a0заполнять выросла на\u00a0+27\u00a0п. п." },
        { title: "Видеовизитка", tag: "↑ Увеличилось количество пользователей, записавших видеовизитки", text: "Добавила короткие подсказки и\u00a0встроила запись видеовизитки в\u00a0заполнение профиля → доля соискателей, записавших видеовизитку при\u00a0регистрации более 50%." },
      ];
  const [zoom, setZoom] = useState<{ items: ZoomItem[]; index: number; fit?: boolean } | null>(null);
  

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="notion-page notion-page--vicv">
      <div className="notion-page-cover vicv-page-cover">
        <img src={headerImg.url} alt={isEn ? "ViCV — a job-search and hiring app for HoReCa" : "ViCV — приложение для поиска работы в HoReCa"} className="notion-page-cover__img" />
        <Link to="/" className="notion-back-link notion-page-cover__back">{isEn ? "← Home" : "← На главную"}</Link>
      </div>

      {/* РАЗДЕЛ 1 — Hero */}
      <section className="vicv-hero vicv-hero--full">
        <div className="vicv-hero__text">
          <h1 className="notion-page-title vicv-title vicv-title--xl">
            {isEn
              ? "ViCV — a job-search and hiring app for HoReCa (restaurants, hotels, and cafés)"
              : "ViCV — приложение для поиска работы и найма персонала в сфере HoReCa (рестораны, отели, кафе)"}
          </h1>
          <p className="vicv-subtitle">{isEn ? "Launch region: Europe" : "География запуска: Европа"}</p>
          <p className="notion-paragraph">
            {isEn
              ? "Unlike its competitors, ViCV replaces the traditional CV with video applications and candidate profiles featuring photos and hard skills. Soft skills are crucial in hospitality, and video lets employers assess a candidate’s presence and communication before an in-person interview."
              : "Основное отличие от конкурентов: отказ от формата резюме в пользу видео-отклика и профиля соискателя с фотографиями и перечислением его хард-скиллов. В сфере гостеприимства софт-скиллы играют решающую роль, и видеоформат позволяет работодателю оценить харизму и речь кандидата ещё до личного собеседования."}
          </p>
        </div>
      </section>


      {/* Аудитории */}
      <h1 className="notion-h1">{isEn ? "Target audience" : "Целевая аудитория приложения"}</h1>
      <div className="vicv-audience">
        <div className="vicv-audience__media">
          <img src={audienceImg.url} alt={isEn ? "ViCV screens for candidates and employers" : "Экраны приложения ViCV для соискателя и работодателя"} loading="lazy" />
        </div>
        <div className="vicv-audience__text">
          <div className="vicv-audience__item">
            <h2 className="notion-h2 vicv-audience__title">{isEn ? "Candidates" : "Соискатели"}</h2>
            <p className="notion-paragraph">
              {isEn ? "Frontline staff — waiters, bartenders, and baristas — of different ages and experience levels, including people just starting their careers" : "Линейный персонал (официанты, бармены, бариста) разного возраста и опыта, включая молодых людей, только начинающих свою карьеру"}
            </p>
          </div>
          <div className="vicv-audience__item">
            <h2 className="notion-h2 vicv-audience__title">{isEn ? "Employers" : "Работодатели"}</h2>
            <p className="notion-paragraph">
              {isEn ? "Owners and managers of small and mid-sized businesses, plus HR specialists at large restaurant chains" : "Владельцы и управляющие малого и среднего бизнеса, а также HR-специалисты крупных ресторанных сетей"}
            </p>
          </div>
        </div>
      </div>

      {/* Задача и бизнес-цель */}
      <h1 className="notion-h1">{isEn ? "The brief" : "Задача"}</h1>
      <div className="vicv-task">
        <div className="vicv-task__main">
          <p className="notion-paragraph"><strong>{isEn ? "Optimize onboarding and profile registration for candidates and employers:" : "Оптимизировать флоу онбординга и регистрации профиля для соискателей и работодателей:"}</strong></p>
          <ul className="vicv-list">
            <li>{isEn ? "Make data entry logical and simple by changing the entire flow and individual screens." : "Сделать заполнение данных логичным и\u00a0простым за\u00a0счёт изменения всего flow и\u00a0отдельных экранов."}</li>
            <li>{isEn ? "Integrate the platform’s key feature — the video introduction." : "Интегрировать ключевую фичу платформы — видеовизитку."}</li>
          </ul>
          <p className="notion-paragraph vicv-goal"><strong>{isEn ? "Goal:" : "Цель:"}</strong>{isEn ? " increase the Onboarding Completion Rate and reduce time to the first key action — posting a job or applying for one." : " повысить конверсию в успешное прохождение онбординга (Onboarding Completion Rate) и ускорить время совершения первого целевого действия в приложении — публикации вакансии, отклика на вакансию."}</p>
        </div>
        <div className="vicv-business__inner">
          <h3 className="notion-h3 vicv-business__title">{isEn ? "Business goal" : "Задача бизнеса"}</h3>
          <p className="notion-paragraph">
            {isEn ? "Grow the active user base by making entry into the product as frictionless as possible." : <> Нарастить базу активных пользователей, сделать вход в&nbsp;продукт для&nbsp;них максимально простым. </>}
          </p>
        </div>
      </div>

      <div className="vicv-wide-image vicv-wide-image--sm vicv-wide-image--gap80">
        <BeforeAfterTabs before={beforeSliderImg.url} after={coverImg.url} isEn={isEn} />
      </div>

      {/* Что было сделано */}
      <div className="about-project vicv-about">
        <div className="about-project__grid vicv-about__grid">
          <div className="about-project__text">
            <span className="vicv-tag vicv-tag--green">{isEn ? "Project in brief" : "О проекте очень коротко"}</span>
            <h1 className="notion-h1 about-project__title">{isEn ? "What was done" : "Что было сделано"}</h1>

            <ul className="vicv-results">
              {results.map((r) => {
                const [head, ...rest] = r.text.split("\n").map((s) => s.trim()).filter(Boolean);
                return (
                  <li key={r.target}>
                    <a href={`#${r.target}`} onClick={scrollToId(r.target)} className="vicv-result-link">
                      <span className="vicv-result-link__arrow">➔</span>
                      <span>{head}</span>
                    </a>
                    {rest.length > 0 && (
                      <ul className="vicv-list vicv-result-sublist">
                        {rest.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="about-project__media">
            <div className="about-project__video-frame">
              <video
                src={onboardingVideo.url}
                autoPlay
                loop
                muted
                playsInline
                aria-label={isEn ? "Onboarding demo video" : "Видео-демонстрация онбординга"}
              />
            </div>
          </div>
        </div>
        <h2 className="notion-h2 vicv-keyres__title">{isEn ? "Key results" : "Основные результаты"}</h2>
        <div className="vicv-keyres">
          {keyResults.map((k) => (
            <div className="vicv-keyres__card" key={k.title}>
              <h3 className="vicv-keyres__card-title">{k.title}</h3>
              <span className="vicv-tag vicv-tag--lilac">{k.tag}</span>
              <p>{k.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Подробное описание */}
      <div className="vicv-detail-head">
        <span className="vicv-tag vicv-tag--green">{isEn ? "Project process · about 3 min read" : "Процесс проекта · около 3\u00a0минут чтения"}</span>
        <h1 className="notion-h1 notion-part-heading">{isEn ? "Detailed project description" : "А теперь поподробнее"}</h1>
      </div>
      <p className="notion-paragraph vicv-lead">
        {isEn ? "At the product launch stage, I was invited to audit the existing UX and identify problem areas. I chose to begin with onboarding and registration because attracting the first users and validating the idea are critical at this stage." : <>На&nbsp;этапе запуска продукта меня пригласили провести UX-аудит текущего интерфейса и&nbsp;выявить проблемные места. Я&nbsp;решила начать с&nbsp;онбординга и&nbsp;регистрации пользователей, потому что&nbsp;на раннем этапе жизни продукта очень важно привлечь первых пользователей и&nbsp;протестировать саму идею. </>}
      </p>

      <h2 className="notion-h2" id="vicv-research">
        {isEn ? "Pre-project research" : "Предпроектные исследования"}
      </h2>

      <div className="vicv-rcards">
        <article className="vicv-rcard vicv-rcard--stack">
          <span className="vicv-tag vicv-tag--lime">{isEn ? "UX audit and tests" : "UX-аудит и тесты"}</span>
          <h3 className="vicv-rcard__title">
            {isEn ? "Ran a UX audit of the existing onboarding and UX tests with 13 users (8 employers and 5 candidates)" : "Провели UX-аудит существующего онбординга и\u00a0UX-тесты с\u00a013 пользователями (8\u00a0работодателей и\u00a05\u00a0соискателей)"}
          </h3>
          <p className="vicv-rcard__sub">{isEn ? "Problems in the existing UX" : "Проблемы в существующем UX"}</p>
          <NumberedList items={auditProblems} />
          <img className="vicv-rcard__full-img" src={beforeUxImg.url} alt={isEn ? "ViCV screens before the redesign" : "Экраны приложения ViCV до редизайна"} loading="lazy" />
          <p className="vicv-rcard__note">
            {isEn ? "The app already had a visual design, but it contained flaws. My main focus was fixing the UX, with a few UI refinements as well." : <>До&nbsp;моей работы приложение уже имело определенный дизайн, но&nbsp;он содержал ошибки. Прежде всего я&nbsp;исправляла UX, но&nbsp;также немного поправила и&nbsp;UI.</>}
          </p>
        </article>

        {/* Глубинные интервью */}
        <article className="vicv-rcard vicv-rcard--stack">
          <span className="vicv-tag vicv-tag--lime">{interviewsCard.tag}</span>
          <h3 className="vicv-rcard__title">{interviewsCard.title}</h3>
          <p className="vicv-rcard__sub">{isEn ? "Key takeaways" : "Ключевые выводы"}</p>
          <NumberedList items={interviewsCard.points} />
          <Link to={interviewsCard.to!} className="research-card__link">
            <span className="research-card__link-emoji">📄 </span>
            {isEn ? "What else employers complain about" : "На что ещё жалуются работодатели"}
          </Link>
        </article>

        {/* Бенчмаркинг */}
        <article className="vicv-rcard vicv-rcard--stack">
          <span className="vicv-tag vicv-tag--lime">{benchCard.tag}</span>
          <h3 className="vicv-rcard__title">{benchCard.title}</h3>
          <img className="vicv-rcard__full-img" src={benchCard.cover} alt={benchCard.tag} loading="lazy" />
          <p className="vicv-rcard__sub">{isEn ? "Key takeaways" : "Ключевые выводы"}</p>
          <NumberedList items={benchCard.points} />
          <Link to={benchCard.to!} className="research-card__link">
            <span className="research-card__link-emoji">📄 </span>
            {isEn ? "More patterns and best practices I found" : "Какие еще паттерны и бестпрактис я нашла"}
          </Link>
        </article>

        {/* Открытые исследования */}
        <article className="vicv-rcard vicv-rcard--stack">
          <span className="vicv-tag vicv-tag--lime">{zoomersCard.tag}</span>
          <h3 className="vicv-rcard__title">{zoomersCard.title}</h3>
          <h4 className="vicv-rcard__table-title">{isEn ? "What matters to candidates" : "Что важно кандидату"}</h4>
          <div className="vicv-table-wrap vicv-exp-table-wrap">
            <table className="vicv-table vicv-exp-table">
              <thead>
                <tr>
                  {(isEn
                    ? ["What matters to candidates", "What it means for the product", "Fields, elements and mechanics to work with"]
                    : ["Что важно кандидату", "Значение для продукта", "Поля, элементы и\u00a0механики, которые можно взять в\u00a0работу"]
                  ).map((h) => <th key={h}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {(isEn ? EXPECTATIONS_EN : EXPECTATIONS_RU).map((r) => (
                  <tr key={r[0]}>
                    <td><strong>{r[0]}</strong></td>
                    <td>{r[1]}</td>
                    <td>
                      <span className="vicv-exp-chips">
                        {r[2].split(/,\s*/).map((c) => <span className="vicv-exp-chip" key={c}>{c}</span>)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link to={zoomersCard.to!} className="research-card__link">
            <span className="research-card__link-emoji">📄 </span>
            {isEn ? "Everything we learned from desk research" : "Всё, что мы узнали из открытых исследований"}
          </Link>
        </article>
      </div>

      <h2 className="notion-h2 vicv-hyp-pool__title">
        {isEn ? "Based on the research, I formed a pool of hypotheses: general ones and separate ones for each role’s onboarding" : "На\u00a0основе проведенных исследований я\u00a0сформировала пул гипотез: общие и\u00a0отдельно для\u00a0онбординга по\u00a0каждой роли"}
      </h2>
      <p className="notion-paragraph">
        {isEn ? "Together with the product manager, we prioritized them and chose the solutions with the greatest expected impact to work on." : "Вместе с\u00a0продактом мы приоритизировали их и\u00a0выбрали для\u00a0проработки решения с\u00a0наибольшим ожидаемым эффектом."}
      </p>
      <h3 className="notion-h3">{isEn ? "General hypotheses" : "Общие гипотезы"}</h3>
      <NumberedList
        items={isEn ? [
          "If we explain the service’s value separately for each role at the start of onboarding, users will better understand why to fill in their profile and complete registration more often.",
          "If we split long forms into one-question screens and offer ready-made answers where possible, users will register faster and make fewer mistakes.",
          "If we show between steps what is already done and what the app is doing for the user, there will be less uncertainty and more motivation to keep filling in the profile.",
        ] : [
          "Если в\u00a0начале онбординга объяснить пользу сервиса отдельно для\u00a0каждой роли, пользователи будут лучше понимать, зачем заполнять профиль, и\u00a0чаще завершать регистрацию.",
          "Если разбить длинные формы на\u00a0экраны с\u00a0одним вопросом и\u00a0по\u00a0возможности предложить готовые варианты ответа, пользователи будут быстрее проходить регистрацию и\u00a0допускать меньше ошибок при\u00a0заполнении.",
          "Если между этапами показывать, что уже завершено и\u00a0что приложение делает для\u00a0пользователя, у\u00a0него будет меньше неопределённости и\u00a0больше мотивации продолжить заполнение профиля.",
        ]}
      />
      <p className="notion-paragraph vicv-hyp-pool__note">
        {isEn ? "I’ll show the other hypotheses I worked on further below — in the sections with solutions for candidates and employers." : "Другие гипотезы, которые я\u00a0взяла в\u00a0работу, покажу дальше\u00a0— в\u00a0разделах с\u00a0решениями для\u00a0соискателей и\u00a0работодателей."}
      </p>

      {/* РАЗДЕЛ 5 — Продуктовые и интерфейсные гипотезы */}
      <h1 className="notion-h1 notion-part-heading">{isEn ? "Product & interface hypotheses" : <>Продуктовые и&nbsp;интерфейсные гипотезы</>}</h1>
      <div className="vicv-metrics-head">
        <p className="notion-paragraph vicv-lead vicv-metrics-head__text">
          {isEn ? "The product owner and I formulated and prioritized hypotheses based on research and early testing." : <>Гипотезы мы сформулировали и приоритезировали вместе с&nbsp;продукт-оунером на&nbsp;основе исследования и&nbsp;первых тестов.</>}
        </p>
        <div className="vicv-hint-pill">
          <MousePointer2 size={15} strokeWidth={2} className="vicv-hint-blue__icon" />
          <span>{isEn ? "Hover a hypothesis to see its priority and rationale." : "Наведите на\u00a0гипотезу — увидите приоритет и\u00a0обоснование."}</span>
        </div>
      </div>

      {hypothesisGroups.map((group) => (
        <div className="vicv-hyp-group" key={group.title}>
          <h2 className="notion-h2 vicv-hyp-group__title">{group.title}</h2>
          <div className="vicv-hypotheses">
            {group.items.map((h) => (
              <div className="vicv-hypothesis" key={h.name}>
                <div className="vicv-hypothesis__name">{h.name}</div>
                <div className="vicv-hypothesis__text" tabIndex={0}>
                  {h.text}
                  <span className={`vicv-sticker vicv-sticker--${h.level}`}>{h.sticker}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}


      {/* РАЗДЕЛ 6 — Реализованные дизайн-решения */}
      <h1 className="notion-h1 notion-part-heading" id="vicv-solutions">
        {isEn ? "Solution development" : "Проработка решения"}
      </h1>
      <div className="vicv-flow" id="vicv-ai">
        <h2 className="notion-h2 vicv-flow__title">{isEn ? "Employer flow" : "Флоу работодателя"}</h2>

        <div className="vicv-solution-intro">
          <div className="vicv-solution-intro__text">
            <p className="notion-paragraph">
              {isEn ? "When completing a company profile on a phone, users often paused onboarding to find information on a computer. Now they can paste a public website or social-media link, which AI uses to fill the profile automatically." : "Заполняя профиль компании с телефона, пользователь часто прерывает онбординг, чтобы найти нужную информацию на компьютере. Теперь достаточно вставить ссылку на открытые данные, и профиль автоматически заполнится с помощью AI."}
            </p>
          </div>

          <button
            type="button"
            className="vicv-scheme-card"
            onClick={() =>
              setZoom({
                items: [{ src: employerSchemeImg.url, caption: isEn ? "Employer onboarding user flow after the redesign" : "User flow онбординга работодателя после внесения изменений" }],
                index: 0,
                fit: true,
              })
            }
          >
            <span className="vicv-scheme-card__thumb">
              <img src={employerSchemeImg.url} alt={isEn ? "Employer onboarding user flow after the redesign" : "User flow онбординга работодателя после внесения изменений"} loading="lazy" />
            </span>
            <span className="vicv-scheme-card__body">
              <span className="vicv-scheme-card__label">
                {isEn ? "Full employer onboarding user flow after the redesign" : "User flow онбординга работодателя после внесения изменений целиком"}
              </span>
              <span className="vicv-scheme-card__hint">
                <ZoomIn size={16} strokeWidth={2} />
                {isEn ? "Click to enlarge" : "Нажмите, чтобы увеличить"}
              </span>
            </span>
          </button>
        </div>

        <div className="vicv-flow-strip">
          <div className="vicv-flow-strip__track">

            {EMPLOYER_SCREENS.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={isEn ? `Employer flow screens ${i + 1}` : `Экраны флоу работодателя ${i + 1}`}
                loading="lazy"
                onClick={() =>
                  setZoom({
                    items: EMPLOYER_SCREENS.map((s2, j) => ({ src: s2, caption: isEn ? `Employer flow — screens ${j + 1}` : `Флоу работодателя — экраны ${j + 1}` })),
                    index: i,
                  })
                }
              />
            ))}
          </div>
        </div>
      </div>

      <div className="vicv-flow">
        <h2 className="notion-h2 vicv-flow__title">{isEn ? "Candidate flow" : "Флоу соискателя"}</h2>

        <div className="vicv-solution-intro">
          <div className="vicv-solution-intro__text">
            <p className="notion-paragraph">
              {isEn ? "The biggest change to the candidate flow was structural. I rebuilt the logic so users first set up the app to search by their criteria — the candidate’s core JTBD — and only then invest time in completing their profile." : <>Самое масштабное изменение во&nbsp;флоу соискателя было в&nbsp;самой структуре. Я&nbsp;перестроила логику экранов таким образом, чтобы сначала пользователь запрягал приложение искать работу по&nbsp;своим критериям (главная JTBD для&nbsp;соискателя), а&nbsp;только потом инвестировал время в&nbsp;заполнение своего профиля.</>}
            </p>
          </div>

          <button
            type="button"
            className="vicv-scheme-card"
            onClick={() =>
              setZoom({
                items: [{ src: candidateSchemeImg.url, caption: isEn ? "Candidate onboarding user flow after the redesign" : "User flow онбординга соискателя после внесения изменений" }],
                index: 0,
                fit: true,
              })
            }
          >
            <span className="vicv-scheme-card__thumb">
              <img src={candidateSchemeImg.url} alt={isEn ? "Candidate onboarding user flow after the redesign" : "User flow онбординга соискателя после внесения изменений"} loading="lazy" />
            </span>
            <span className="vicv-scheme-card__body">
              <span className="vicv-scheme-card__label">
                {isEn ? "Full candidate onboarding user flow after the redesign" : "User flow онбординга соискателя после внесения изменений целиком"}
              </span>
              <span className="vicv-scheme-card__hint">
                <ZoomIn size={16} strokeWidth={2} />
                {isEn ? "Click to enlarge" : "Нажмите, чтобы увеличить"}
              </span>
            </span>
          </button>
        </div>

        <div className="vicv-flow-strip">
          <div className="vicv-flow-strip__track">
            {CANDIDATE_SCREENS.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={isEn ? `Candidate flow screens ${i + 1}` : `Экраны флоу соискателя ${i + 1}`}
                loading="lazy"
                onClick={() =>
                  setZoom({
                    items: CANDIDATE_SCREENS.map((s2, j) => ({ src: s2, caption: isEn ? `Candidate flow — screens ${j + 1}` : `Флоу соискателя — экраны ${j + 1}` })),
                    index: i,
                  })
                }
              />
            ))}
          </div>
        </div>




        <div className="vicv-profile-split">
          <div className="vicv-profile-split__text">
            <h3 className="notion-h3 vicv-profile-split__heading">{isEn ? "Candidate profile" : "Профиль соискателя"}</h3>
            <p className="notion-paragraph">
              {isEn ? "Before publishing, we show candidates their profile exactly as an employer will see it. The block hierarchy reflects the specifics of HoReCa hiring." : "Перед публикацией мы показываем кандидату его профиль в том виде, в каком его увидит работодатель. Логика расположения блоков основана на специфике найма в HoReCa"}
            </p>
          </div>
          <div className="vicv-profile-split__media">
            <video
              className="vicv-profile-video"
              src={candidateProfileVideo.url}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
            />
          </div>
        </div>

      </div>

      <VicvZoom
        items={zoom?.items ?? null}
        index={zoom?.index ?? 0}
        fit={zoom?.fit}
        onIndexChange={(i) => setZoom((z) => (z ? { ...z, index: i } : z))}
        onClose={() => setZoom(null)}
      />



      {/* РАЗДЕЛ 7 — Тестирование */}
      <h1 className="notion-h1 notion-part-heading">{isEn ? "Testing" : "Тестирование"}</h1>
      <div className="vicv-testing-grid">
        <p className="notion-paragraph vicv-lead vicv-testing-grid__main" style={{ whiteSpace: "pre-line" }}>
          {isEn ? <>{"I ran usability testing on the onboarding flow. Overall, users completed it successfully, but we hit two snags:\n\n1. "}<strong>Candidates’ salary expectations</strong>{"\n\nUsers did not know the market and got stuck trying to choose a reasonable number.\n\n"}<strong>Fix:</strong>{" removed this question from candidate onboarding. It remained on the employer side when posting a job and in search filters.\n\n2. "}<strong>Work experience</strong>{"\n\nUsers were intimidated by the many empty fields and closed the screen, leaving the profile blank.\n\n"}<strong>Fix:</strong>{" simplified experience entry with ready-made options."}</> : <>{"В\u00a0целом, пользователи успешно проходили весь флоу до\u00a0конца, но\u00a0мы споткнулись на\u00a0двух моментах:\n\n1. "}
          <strong>Зарплатные ожидания соискателей</strong>
          {"\n\nЭтот экран сильно тормозил весь процесс. Пользователи не\u00a0знают рынок, они зависали, пытаясь выбрать адекватную цифру.\u00a0\n\n"}
          <strong>Решение:</strong>
          {"\u00a0Полностью убрать этот вопрос из\u00a0онбординга соискателя. Этот пункт остался на\u00a0стороне работодателя при\u00a0публикации вакансии и\u00a0при\u00a0поиске в\u00a0фильтрах.\n\n2. "}
          <strong>Опыт работы</strong>
          {"\n\nПользователи открывали этот раздел, пугались количества пустых полей, которые нужно заполнять вручную, и\u00a0просто закрывали экран, оставляя профиль пустым. Но\u00a0время при\u00a0этом тратилось.\n\n"}
          <strong>Решение:</strong>
          {" упростили ввод опыта за\u00a0счет выбора из\u00a0готовых вариантов."}</>}
        </p>

        <aside className="vicv-testing-aside">
          <p className="notion-paragraph" style={{ whiteSpace: "pre-line" }}>
            <strong>{isEn ? "⚠️ Important" : "⚠️ Важно"}</strong>
            {isEn
              ? "\n\nTesting cannot reliably measure drop-off at sensitive steps such as uploading a selfie or recording a video. Test participants are motivated to finish, while real users may get distracted, feel unsure about appearing on camera, and postpone registration.\n\nThat is why I strongly advocated for product analytics: real behavior and drop-off points need to be measured in the live product."
              : "\n\nНа\u00a0тестах сложно измерить drop-off пользователей на\u00a0чувствительных шагах\u00a0— загрузке селфи или\u00a0записи видео. У\u00a0тестировщика есть мотивация пройти сценарий до\u00a0конца, он\u00a0не закроет приложение. А\u00a0пользователь легко отвлекается, сомневается, хорошо ли\u00a0он выглядит в\u00a0кадре прямо сейчас, и\u00a0откладывает завершение регистрации.\n\nПоэтому я\u00a0сильно боролась за\u00a0внедрение продуктовой аналитики: реальное поведение людей и\u00a0точки отвала на\u00a0живом продукте мы\u00a0будем замерять по\u00a0метрикам."}
          </p>
        </aside>
      </div>


      <div className="vicv-wide-image">
        <img src={afterTestImg.url} alt={isEn ? "Work experience screens before and after testing" : "Экраны опыта работы до и после теста"} loading="lazy" />
      </div>

      {/* Пункт 3 — Раскрытие ценности до регистрации */}
      <div className="vicv-testing-item">
        <h3 className="notion-h3">{isEn ? "Revealing value before registration" : "Раскрытие ценности до регистрации"}</h3>
        <p className="notion-paragraph" style={{ whiteSpace: "pre-line" }}>
          {isEn
            ? "When candidates first open the app, we let them peek inside by showing a limited live feed of recent jobs.\n\nBecause this is the first screen users encounter, we refined it alongside the main onboarding flow. After testing several designs, we chose a more compact layout: smaller photos fit more listings on one screen without reducing useful information."
            : "Когда соискатель впервые открывает приложение, мы даем ему «подглядеть» за тем, что происходит внутри, показывая реальную ленту свежих вакансий (но в ограниченном режиме).\n\nПоскольку это первый экран, встречающий пользователя, мы детально проработали его вместе с основным онбордингом. В ходе тестирования нескольких вариантов дизайна выбор пал на более компактную верстку: на одном экране помещается больше вакансий за счет уменьшения размера фотографий, при этом объем полезных данных остался прежним."}
        </p>
      </div>

      <div className="vicv-wide-image">
        <img
          src={feedBeforeAfterImg.url}
          alt={isEn ? "Recent jobs feed: original and compact card layouts" : "Лента свежих вакансий: исходная и компактная верстка карточек"}
          loading="lazy"
        />
      </div>

      {/* РАЗДЕЛ 8 — Метрики */}

      <h1 className="notion-h1 notion-part-heading" id="vicv-metrics">
        {isEn ? "Introducing product metrics" : "Внедрение продуктовых метрик"}
      </h1>
      <div className="vicv-metrics-head">
        <p className="notion-paragraph vicv-lead vicv-metrics-head__text">
          {isEn
            ? "As ViCV was a startup just entering the market, we needed to decide which metrics to track. I handled the entire process, from selecting indicators to creating an event map, which developers used to configure precise logging across app screens and controls."
            : "Так как ViCV — это стартап, который только выходит на рынок, надо было определиться с метриками, которые мы будем отслеживать. Эта участь — от выбора показателей до составления карты событий — легла на меня. На основе этой карты разработчики смогли настроить точечное логирование событий на кнопках и экранах приложения."}
        </p>
        <div className="vicv-hint-pill">
          <MousePointer2 size={15} strokeWidth={2} className="vicv-hint-blue__icon" />
          <span>{isEn ? "Hover a metric name to read its description." : "Наведите на\u00a0название метрики, чтобы прочитать описание."}</span>
        </div>
      </div>
      <div className="vicv-metrics">
        {metrics.map((col) => (
          <div className="vicv-metrics__col" key={col.title}>
            <h3 className="vicv-metrics__title">{col.title}</h3>
            <ul className="vicv-metrics__list">
              {col.items.map((m) => (
                <li
                  key={m.name}
                  className={`vicv-metric${m.main ? " vicv-metric--main" : ""}`}
                  tabIndex={0}
                >
                  {m.main && (
                    <Star
                      size={16}
                      strokeWidth={0}
                      fill="currentColor"
                      className="vicv-metric__star"
                    />
                  )}
                  {m.name}
                  <span className="vicv-metric__tooltip">{m.text}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* РАЗДЕЛ 9 — Что дальше */}

      <h1 className="notion-h1 notion-part-heading" id="vicv-next">
        {isEn ? "What’s next?" : "Что дальше?"}
      </h1>
      <p className="notion-paragraph vicv-lead vicv-next__lead">
        {isEn ? "I am continuing to work on the app — upcoming chapters will cover other flows." : "Я\u00a0продолжаю работу над\u00a0приложением\u00a0— в\u00a0следующих сериях расскажу о\u00a0других флоу."}
      </p>
      <div className="vicv-next">
        <article className="vicv-next-card">
          <img
            src={vicvNextEmployer.url}
            alt={isEn ? "Employer screen — Under construction" : "Экран работодателя — «Under construction» на фоне размытого фото"}
            className="vicv-next-card__image"
            loading="lazy"
          />
          <span className="vicv-next-card__tag">{isEn ? "Employer" : "Работодатель"}</span>
          <h3 className="vicv-next-card__title">{isEn ? "Job management" : "Управление вакансиями"}</h3>
          <p className="vicv-next-card__subtitle">Vacancy Management</p>
          <p className="vicv-next-card__text">
            {isEn ? "A tool for quickly publishing, managing, and archiving job listings, with detailed application statistics." : "Инструмент для\u00a0быстрой публикации, ведения и\u00a0архивирования вакансий, а\u00a0также отслеживания детальной статистики по\u00a0откликам кандидатов."}
          </p>
        </article>
        <article className="vicv-next-card">
          <img
            src={vicvNextCandidate.url}
            alt={isEn ? "Candidate screen — Work in progress" : "Экран соискателя — «Work in progress» на фоне размытого фото"}
            className="vicv-next-card__image"
            loading="lazy"
          />
          <span className="vicv-next-card__tag">{isEn ? "Candidate" : "Соискатель"}</span>
          <h3 className="vicv-next-card__title">{isEn ? "Search & applications" : "Поиск и отклики"}</h3>
          <p className="vicv-next-card__subtitle">Job Search & Applications</p>
          <p className="vicv-next-card__text">
            {isEn ? "Search current listings with flexible filters and an interactive map, apply directly, and track application status in real time." : "Поиск актуальных вакансий по\u00a0гибким фильтрам и\u00a0интерактивной карте с\u00a0возможностью отправлять отклики и\u00a0отслеживать их\u00a0статус в\u00a0реальном времени."}
          </p>
        </article>
      </div>

    </div>
  );
}
