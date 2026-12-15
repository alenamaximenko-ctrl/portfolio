import { Fragment, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useLang } from "@/i18n/lang";

import hero1Asset from "@/assets/about/hero-1.png.asset.json";
import hero3aAsset from "@/assets/about/hero-3a.png.asset.json";
import hero3bAsset from "@/assets/about/hero-3b.png.asset.json";
import hero4Asset from "@/assets/about/hero-4.png.asset.json";
import hero5Asset from "@/assets/about/hero-5.png.asset.json";
import hero6Asset from "@/assets/about/hero-6.png.asset.json";
import hero7Asset from "@/assets/about/hero-7.png.asset.json";
import hero8Asset from "@/assets/about/hero-8.png.asset.json";
import researchDiamondGreen from "@/assets/about/research-diamond-green-transparent.png";
import researchDiamondPink from "@/assets/about/research-diamond-pink-transparent.png";

const CV_URL =
  "https://docs.google.com/document/d/1X3d8y8wNqAAr2otGXOgdQe0eXSPMKYF4CKzSnf07Hec/edit?usp=sharing";
const TG_URL = "https://t.me/a6senth";

const WORDS = ["один", "два", "три", "четыре", "пять", "шесть", "семь", "восемь"];

const STATIC_IMAGES: Record<number, { url: string; alt: string }> = {
  4: { url: hero4Asset.url, alt: "Светофор с иконками поиска, редактирования и звезды" },
  5: { url: hero5Asset.url, alt: "Синий тамагочи с надписью Design" },
  6: { url: hero6Asset.url, alt: "Автомат с игрушками и синей уточкой" },
  7: { url: hero7Asset.url, alt: "Полигональная чайка в синей кепке" },
  8: { url: hero8Asset.url, alt: "Синий бинокль с глазами" },
};

/** Two frames swapped every 500ms without transitions */
function FlipImages() {
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setFrame((f) => (f === 0 ? 1 : 0)), 500);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="ab-figure">
      <img
        src={frame === 0 ? hero3aAsset.url : hero3bAsset.url}
        alt="Ретро-компьютер, рисующий пиксельное сердце"
        className="ab-figure__img"
        loading="eager"
      />
    </div>
  );
}

function Placeholder({ n }: { n: number }) {
  if (n === 1) {
    return (
      <img
        src={hero1Asset.url}
        alt="Картинка один"
        className="ab-ph__img"
        loading="eager"
      />
    );
  }
  if (n === 2) {
    return (
      <div className="ab-diamond" aria-label="Красный стеклянный ромб становится зелёным при наведении">
        <img
          src={researchDiamondGreen}
          alt="Зелёный стеклянный ромб"
          className="ab-diamond__img"
          loading="eager"
        />
        <img
          src={researchDiamondPink}
          alt=""
          className="ab-diamond__img ab-diamond__img--pink"
          aria-hidden="true"
          loading="eager"
        />
      </div>
    );
  }
  if (n === 3) return <FlipImages />;
  const img = STATIC_IMAGES[n];
  if (img) {
    return (
      <div className={`ab-figure${n === 5 || n === 8 ? " ab-figure--lg" : ""}`}>
        <img src={img.url} alt={img.alt} className="ab-figure__img" loading="lazy" />
      </div>
    );
  }
  return (
    <div className="ab-ph" aria-label={`Картинка ${n}`}>
      <span>Картинка {WORDS[n - 1] ?? n}</span>
    </div>
  );
}


type Tone = "blue" | "light" | "dark";

interface Scene {
  n: number;
  tone: Tone;
  title: React.ReactNode;
  hero?: boolean;
  anchor?: string;
  text: React.ReactNode;
}

const SCENES: Scene[] = [
  {
    n: 1,
    tone: "blue",
    hero: true,
    title: (
      <>
        Мой подход
        <br />к задачам
        <br />и к людям
      </>
    ),

    text: (
      <p>
        Я фокусируюсь на продуктовых задачах и мобильных/веб-приложениях. Больше всего меня драйвят
        направления EdTech, TravelTech, а также внутренние B2E-сервисы, которые делают
        взаимодействие внутри команд удобным и прозрачным.
      </p>
    ),
  },
  {
    n: 2,
    tone: "light",
    title: "Дизайн для людей на основе реальных исследований",
    text: (
      <p>
        Мне нравится общаться с живыми людьми со всеми их несовершенствами: ошибками, ленью и
        заблуждениями. Понимать как они думают, чувствуют и принимают решения. Моя большая
        цель — делать жизнь людей проще.
      </p>
    ),
  },
  {
    n: 3,
    tone: "light",
    title: "AI меняет мир, но человеку нужен человек",
    text: (
      <p>
        Использую ИИ для исследований, вайб-кодинга и быстрых прототипов. Но за смыслы, эмпатию и
        бережную работу с вниманием пользователя всегда отвечаю сама.
      </p>
    ),
  },
  {
    n: 4,
    tone: "dark",
    title: "Гипотезы, тесты и метрики",
    text: (
      <p>
        Красивое решение должно быть рабочим. Я опираюсь на исследования, формулирую и тестирую
        гипотезы, а главным критерием истины считаю реальный пользовательский опыт и цифры на
        практике.
      </p>
    ),
  },
  {
    n: 5,
    tone: "blue",
    title: "Мир не стоит на месте и я не собираюсь",
    text: (
      <p>
        Я постоянно изучаю что-то новое: слежу за трендами, читаю профильные статьи или тестирую
        свежие инструменты и стараюсь сразу внедрять новые знания в реальную работу.
      </p>
    ),
  },
  {
    n: 6,
    tone: "dark",
    title: "У меня есть опыт в разных областях и сферах бизнеса",
    text: (
      <p>
        За годы своей работы в агентстве и в качестве стороннего арт-директора я создавала материалы
        для обучения сотрудников, IR-коммуникации и годовые отчёты со сложной аналитикой для
        инвесторов, а также тематические спецпроекты.
      </p>
    ),
  },
  {
    n: 7,
    tone: "blue",
    anchor: "life",
    title: "Менять контекст для меня уже привычно",
    text: (
      <p>
        Я много раз переезжала — родилась на Дальнем Востоке, жила в Москве и Санкт-Петербурге, а
        сейчас мой дом — Стамбул.
      </p>
    ),
  },
  {
    n: 8,
    tone: "blue",
    title: "Я очень любопытна и люблю глубоко погружаться в разные темы",
    text: <p>Меня вдохновляют искусство, культура, история и всё, что создано человеком. Люблю слушать подкасты, разглядывать карты и ходить в музеи. </p>,
  },
];

const PRINCIPLES = [
  {
    title: "Системный подход",
    text: "Я не решаю задачи в вакууме. Всегда глубоко погружаюсь в контекст и анализирую продукт.",
  },
  {
    title: "Партнёрство с бизнесом и живой диалог",
    text: "Я люблю ходить на созвоны и задавать много вопросов. Клиент может не знать, как именно решить задачу визуально или продуктово, но он всегда знает свой бизнес лучше меня.",
  },
  {
    title: "Открытая коммуникация и предсказуемость процессов",
    text: "У всех нас разный бэкграунд, поэтому для меня нет понятий «и так всё очевидно». Синхронизация и обсуждение деталей важны и стоят потраченного времени.",
  },
  {
    title: "Командная синергия",
    text: "Работа занимает огромную часть жизни, поэтому для меня в команде важны общие ценности, открытая коммуникация и сила совместных решений.",
  },
];

const HOBBY_EMOJI = ["🧊 ✈️ 🏝️", "🌴 💻 🧘\u200d♀️", "🎨 🍳 🥾"];

const HOBBIES = [
  "Я люблю изучать другие культуры и путешествовать: побывала в 40+ странах — от Исландии до Непала. Сейчас увлекаюсь историей: изучаю Балканские и Опиумные войны (это в Китае было).",
  "Несколько лет зимовала в Азии (Вьетнам, Таиланд, Бали) — этот опыт научил меня держать баланс между работой и жизнью без внешнего контроля, даже если за окном пальмы.",
  "В свободное время пишу картины, исследую кулинарию и раз в год прохожу кусочек Ликийской тропы (для проверки формы).",
];

const EN_SCENE_COPY: Record<number, { title: React.ReactNode; text: string }> = {
  1: {
    title: (
      <>
        My approach
        <br />to work
        <br />and people
      </>
    ),
    text: "I focus on product challenges and mobile and web apps. I'm most driven by EdTech, TravelTech and internal B2E services that make teamwork simple and transparent.",
  },
  2: {
    title: "Design for people, grounded in real research",
    text: "I enjoy talking to real people with all their imperfections: mistakes, laziness and misconceptions. Understanding how they think, feel and make decisions. My big goal is to make people's lives easier.",
  },
  3: {
    title: "AI is changing the world, but people still need people",
    text: "I use AI for research, vibe coding and rapid prototyping. But meaning, empathy and respect for the user's attention are always my own responsibility.",
  },
  4: {
    title: "Hypotheses, tests and metrics",
    text: "A beautiful solution has to work. I rely on research, form and test hypotheses, and treat real user experience and real-world numbers as the ultimate measure of truth.",
  },
  5: {
    title: "The world doesn't stand still, and neither do I",
    text: "I'm always learning: following trends, reading industry articles, testing new tools — and putting new knowledge into practice right away.",
  },
  6: {
    title: "I have experience across many fields and industries",
    text: "Over the years at an agency and as a freelance art director, I created employee training materials, IR communications, annual reports with complex analytics for investors, and themed special projects.",
  },
  7: {
    title: "Changing context comes naturally to me",
    text: "I've moved many times: I was born in the Russian Far East, lived in Moscow and Saint Petersburg, and Istanbul is now my home.",
  },
  8: {
    title: "I'm deeply curious and love diving into different topics",
    text: "I'm inspired by art, culture, history and everything made by people. I love podcasts, studying maps and visiting museums.",
  },
};

const SCENES_EN: Scene[] = SCENES.map((s) => ({
  ...s,
  title: EN_SCENE_COPY[s.n].title,
  text: <p>{EN_SCENE_COPY[s.n].text}</p>,
}));

const PRINCIPLES_EN = [
  {
    title: "A systems approach",
    text: "I don't solve problems in a vacuum. I always dive deep into the context and analyse the product.",
  },
  {
    title: "Partnership with the business and real dialogue",
    text: "I like calls and asking lots of questions. A client may not know how to solve a problem visually or in product terms, but they always know their business better than I do.",
  },
  {
    title: "Open communication and predictable processes",
    text: "We all have different backgrounds, so nothing is ever \u201cobvious\u201d to me. Syncing up and discussing details matters and is worth the time.",
  },
  {
    title: "Team synergy",
    text: "Work takes up a huge part of life, so shared values, open communication and the power of joint decisions matter to me in a team.",
  },
];

const HOBBIES_EN = [
  "I love exploring other cultures and travelling: I've been to 40+ countries, from Iceland to Nepal. These days I'm into history, reading about the Balkan Wars and the Opium Wars (those were in China).",
  "I spent several winters in Asia (Vietnam, Thailand, Bali). It taught me to balance work and life without outside control, even with palm trees outside the window.",
  "In my free time I paint, explore cooking and once a year hike a stretch of the Lycian Way (to check I'm still in shape).",
];

const UI_COPY = {
  ru: {
    back: "Назад", work: "Как я работаю", life: "Вне работы", cv: "Резюме", tg: "Телеграм",
    principlesTitle: "Что для меня важно в процессах",
    principlesLead: "Я считаю, что сильный продукт рождается не в изоляции, а на стыке контекста, бизнеса и командной работы",
    hobbies: "Мои увлечения",
    contact: "Напишите мне, если хотите сотрудничать!",
    myTg: "Мой телеграм",
  },
  en: {
    back: "Back", work: "How I work", life: "Beyond work", cv: "CV", tg: "Telegram",
    principlesTitle: "What matters to me in the process",
    principlesLead: "I believe a strong product isn't born in isolation, but where context, business and teamwork meet",
    hobbies: "My hobbies",
    contact: "Get in touch if you'd like to work together!",
    myTg: "My Telegram",
  },
};

/** Fade/rise reveal on scroll */
function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function About() {
  const { lang } = useLang();
  const en = lang === "en";
  const scenes = en ? SCENES_EN : SCENES;
  const principles = en ? PRINCIPLES_EN : PRINCIPLES;
  const hobbies = en ? HOBBIES_EN : HOBBIES;
  const t = UI_COPY[en ? "en" : "ru"];
  const [active, setActive] = useState(0);
  const sceneRefs = useRef<(HTMLDivElement | null)[]>([]);
  useReveal();

  useEffect(() => {
    let frame = 0;
    const updateActiveScene = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const viewportCenter = window.innerHeight / 2;
        let closestIndex = 0;
        let closestDistance = Number.POSITIVE_INFINITY;

        sceneRefs.current.forEach((scene, index) => {
          if (!scene) return;
          const rect = scene.getBoundingClientRect();
          const distance = Math.abs(rect.top + rect.height / 2 - viewportCenter);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        });

        setActive(closestIndex);
      });
    };

    updateActiveScene();
    window.addEventListener("scroll", updateActiveScene, { passive: true });
    window.addEventListener("resize", updateActiveScene);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveScene);
      window.removeEventListener("resize", updateActiveScene);
    };
  }, []);

  useEffect(() => {
    let animationFrame = 0;
    let isSettling = false;
    let previousScrollBehavior = "";

    const getNearestSceneIndex = () => {
      const viewportCenter = window.innerHeight / 2;
      let nearestIndex = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;

      sceneRefs.current.forEach((scene, index) => {
        if (!scene) return;
        const rect = scene.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - viewportCenter);
        if (distance < nearestDistance) {
          nearestIndex = index;
          nearestDistance = distance;
        }
      });
      return nearestIndex;
    };

    const smoothlyMoveToScene = (targetIndex: number) => {
      if (window.innerWidth <= 1024 || isSettling) return;
      const target = sceneRefs.current[targetIndex];
      if (!target) return;

      const viewportCenter = window.innerHeight / 2;
      const targetRect = target.getBoundingClientRect();
      const startY = window.scrollY;
      const targetY = startY + targetRect.top + targetRect.height / 2 - viewportCenter;
      const distance = targetY - startY;
      if (Math.abs(distance) < 2) return;

      const duration = Math.min(1050, Math.max(760, Math.abs(distance) * 0.55));
      const startedAt = performance.now();
      previousScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      isSettling = true;

      const animate = (now: number) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        const eased = progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        window.scrollTo(0, startY + distance * eased);
        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          isSettling = false;
          document.documentElement.style.scrollBehavior = previousScrollBehavior;
        }
      };

      animationFrame = requestAnimationFrame(animate);
    };

    const isOverFreeSection = () => {
      const viewportCenter = window.innerHeight / 2;
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>(".ab-section")
      );
      return sections.some((el) => {
        const rect = el.getBoundingClientRect();
        // свободный (нативный) скролл, пока блок с карточками виден в кадре
        return rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
      });
    };

    const handleWheel = (event: WheelEvent) => {
      if (window.innerWidth <= 1024 || Math.abs(event.deltaY) < 2) return;
      if (isSettling) {
        // пока идёт плавный доводчик — блокируем нативный скролл, иначе он конфликтует с анимацией
        if (event.cancelable) event.preventDefault();
        return;
      }
      if (isOverFreeSection()) return; // не перехватываем скролл на блоках с карточками

      const currentIndex = getNearestSceneIndex();
      const direction = event.deltaY > 0 ? 1 : -1;

      // Между рабочими и личными сценами находится самостоятельный блок
      // с карточками. Не перелистываем его программно ни в одну сторону.
      const isCrossingPrinciples =
        (currentIndex === 5 && direction > 0) ||
        (currentIndex === 6 && direction < 0);
      if (isCrossingPrinciples) return;

      const nextIndex = Math.max(0, Math.min(SCENES.length - 1, currentIndex + direction));
      if (nextIndex === currentIndex) return; // на краях — нативный скролл к секциям

      const current = sceneRefs.current[currentIndex];
      if (current) {
        const rect = current.getBoundingClientRect();
        const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
        // если текущая сцена ещё далеко от центра — сначала доводим её
        if (Math.abs(offset) > window.innerHeight * 0.35) {
          event.preventDefault();
          smoothlyMoveToScene(currentIndex);
          return;
        }
      }

      event.preventDefault();
      smoothlyMoveToScene(nextIndex);
    };


    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      cancelAnimationFrame(animationFrame);
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const tone = scenes[active]?.tone ?? "blue";
  const activeTab = active >= 6 ? "life" : "work";

  return (
    <div className={`ab-page ab-page--${tone} ${active === 0 ? "ab-page--hero" : ""}`}>
      <header className="ab-nav">
        <Link to="/" className="ab-nav__back">
          <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
          {t.back}
        </Link>
        <div className="ab-nav__tabs" data-tab={activeTab}>
          <button
            type="button"
            className={activeTab === "work" ? "is-active" : ""}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            {t.work}
          </button>
          <button
            type="button"
            className={activeTab === "life" ? "is-active" : ""}
            onClick={() => scrollTo("life")}
          >
            {t.life}
          </button>
        </div>

        <div className="ab-nav__links">
          <a href={CV_URL} target="_blank" rel="noopener noreferrer">
            {t.cv}
          </a>
          <a href={TG_URL} target="_blank" rel="noopener noreferrer">
            {t.tg}
          </a>
        </div>
      </header>

      {/* Scroll stage: sticky centered visual, scenes scroll past */}
      {[scenes.slice(0, 6), scenes.slice(6)].map((group, gi) => {
        const offset = gi === 0 ? 0 : 6;
        return (
          <Fragment key={gi}>
          <section className="ab-stage-wrap">
            <div className="ab-stage-col" aria-hidden="true">
              <div className="ab-stage">
                {group.map((s, li) => {
                  const i = offset + li;
                  return (
                    <div
                      key={s.n}
                      className={`ab-stage__item ${
                        i === active ? "is-active" : i < active ? "is-past" : "is-next"
                      }`}
                    >
                      <Placeholder n={s.n} />
                    </div>
                  );
                })}
              </div>
            </div>

            {group.map((s, li) => {
              const i = offset + li;
              return (
                <div
                  key={s.n}
                  id={s.anchor}
                  data-scene={i}
                  ref={(el) => (sceneRefs.current[i] = el)}
                  className={`ab-scene ${s.anchor ? "ab-anchor" : ""}`}
                >
                  <div className="ab-scene__side ab-scene__side--left" data-reveal>
                    {s.hero ? (
                      <h1 className="ab-row__title ab-hero__title">{s.title}</h1>
                    ) : (
                      <h2 className="ab-row__title">{s.title}</h2>
                    )}
                  </div>
                  <div className="ab-scene__spacer" />
                  <div className="ab-scene__ph" data-reveal>
                    <Placeholder n={s.n} />
                  </div>

                  <div className="ab-scene__side ab-scene__side--right ab-row__text" data-reveal>
                    {s.text}
                  </div>
                </div>
              );
            })}

          </section>

            {gi === 0 && (
              <section className="ab-section ab-section--tone ab-section--inline">
                <div className="ab-block" data-reveal>
                  <h2 className="ab-block__title">{t.principlesTitle}</h2>
                  <p className="ab-block__lead">
                    {t.principlesLead}
                  </p>
                  <div className="ab-cards ab-cards--4">
                    {principles.map((p, i) => (
                      <div
                        key={p.title}
                        className="ab-card"
                        data-reveal
                        style={{ transitionDelay: `${i * 90}ms` }}
                      >
                        <h3 className="ab-card__title">{p.title}</h3>
                        <p className="ab-card__text">{p.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}
          </Fragment>
        );
      })}

      <section className="ab-section ab-section--blue ab-section--hobbies">
        <div className="ab-block">
          <h2 className="ab-block__title ab-block__title--lg" data-reveal>
            {t.hobbies}
          </h2>
          <div className="ab-cards ab-cards--4">
            {hobbies.map((h, i) => (
              <div key={i} className="ab-card" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <div className="ab-card__star">{HOBBY_EMOJI[i]}</div>
                <p className="ab-card__text">{h}</p>
              </div>
            ))}
            <div className="ab-card ab-card--white" data-reveal style={{ transitionDelay: "210ms" }}>
              <h3 className="ab-card__title">{t.contact}</h3>
              <a href={TG_URL} target="_blank" rel="noopener noreferrer" className="ab-card__link">
                {t.myTg} <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
