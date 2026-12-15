import { useState, useEffect } from "react";
import { useLang } from "@/i18n/lang";
import { EN_UI_EXPERIMENTS, EN_EXPERIMENTS_SECTION } from "@/i18n/home";
import fitnessApp1 from "@/assets/experiments/fitness-app-1.png.asset.json";
import fitnessApp2 from "@/assets/experiments/fitness-app-2.png.asset.json";
import ccCover from "@/assets/experiments/credit-calc-cover-v2.png.asset.json";
import cc11 from "@/assets/experiments/cc-slide-11.png.asset.json";
import cc12 from "@/assets/experiments/cc-slide-12.png.asset.json";
import cc13 from "@/assets/experiments/cc-slide-13.png.asset.json";
import cc14 from "@/assets/experiments/cc-slide-14-v2.png.asset.json";
import cc20 from "@/assets/experiments/cc-slide-20.png.asset.json";
import cc21 from "@/assets/experiments/cc-slide-21.png.asset.json";
import cc22 from "@/assets/experiments/cc-slide-22.png.asset.json";
import cc23 from "@/assets/experiments/cc-slide-23.png.asset.json";
import cc24 from "@/assets/experiments/cc-slide-24.png.asset.json";
import cc25 from "@/assets/experiments/cc-slide-25.png.asset.json";
import cc26 from "@/assets/experiments/cc-slide-26.png.asset.json";
import cc27 from "@/assets/experiments/cc-slide-27.png.asset.json";
import cc28 from "@/assets/experiments/cc-slide-28.png.asset.json";
import cc29 from "@/assets/experiments/cc-slide-29.png.asset.json";
import szCover from "@/assets/experiments/sz-cover.png.asset.json";
import sz2 from "@/assets/experiments/sz-slide-2.png.asset.json";
import sz3 from "@/assets/experiments/sz-slide-3.png.asset.json";
import sz4 from "@/assets/experiments/sz-slide-4.png.asset.json";
import sz5 from "@/assets/experiments/sz-slide-5.png.asset.json";
import sz6 from "@/assets/experiments/sz-slide-6.png.asset.json";
import sz7 from "@/assets/experiments/sz-slide-7.png.asset.json";
import sz8 from "@/assets/experiments/sz-slide-8.png.asset.json";
import sz9 from "@/assets/experiments/sz-slide-9.png.asset.json";
import sz10 from "@/assets/experiments/sz-slide-10.png.asset.json";
import sz11 from "@/assets/experiments/sz-slide-11.png.asset.json";
import sz12 from "@/assets/experiments/sz-slide-12.png.asset.json";
import szHover from "@/assets/experiments/sz-hover.png.asset.json";
import tmCover from "@/assets/experiments/tm-cover.png.asset.json";
import tmLight from "@/assets/experiments/tm-light.png.asset.json";
import tmFrame76 from "@/assets/experiments/tm-frame-76.png.asset.json";
import oz1 from "@/assets/experiments/ozon-1.png.asset.json";
import oz2 from "@/assets/experiments/ozon-2.png.asset.json";
import ozCover from "@/assets/experiments/ozon-cover.png.asset.json";
import oz3 from "@/assets/experiments/ozon-3.png.asset.json";
import oz4 from "@/assets/experiments/ozon-4.png.asset.json";
import oz5 from "@/assets/experiments/ozon-5.png.asset.json";
import oz6 from "@/assets/experiments/ozon-6.png.asset.json";
import oz7 from "@/assets/experiments/ozon-7.png.asset.json";
import oz8 from "@/assets/experiments/ozon-8.png.asset.json";
import oz9 from "@/assets/experiments/ozon-9.png.asset.json";
import oz10 from "@/assets/experiments/ozon-10.png.asset.json";
import oz11 from "@/assets/experiments/ozon-11.png.asset.json";
import oz12 from "@/assets/experiments/ozon-12.png.asset.json";
import oz13 from "@/assets/experiments/ozon-13.png.asset.json";
import ozDemo from "@/assets/experiments/ozon-demo.mov.asset.json";
import vpnCombo from "@/assets/experiments/vpn-combo.mp4.asset.json";
import vpn3 from "@/assets/experiments/vpn-3.mov.asset.json";
import vpn4 from "@/assets/experiments/vpn-4.mov.asset.json";
import vpnOff from "@/assets/experiments/vpn-off.png.asset.json";

export interface Experiment {
  slug: string;
  title: string;
  caption: string;
  tags: string[];
  cover?: string;
  hover?: string;
  images: string[];
  page?: string;
  dark?: boolean;
}

export const experiments: Experiment[] = [
  {
    slug: "ozon-buyer-portrait",
    title: "Портрет покупателя в\u00a0Ozon Seller\u00a0—\n2-е место на\u00a0Product Design Challenge",
    caption: "Превратила набор данных об\u00a0аудитории в\u00a0интерфейс аналитики для\u00a0продавцов",
    tags: ["UX", "UI", "Аналитика данных", "Дашборд", "Конкурс"],
    cover: ozCover.url,
    page: "/case/ozon",
    hover: oz11.url,
    images: [oz1.url, oz2.url, oz3.url, oz4.url, oz5.url, oz6.url, oz7.url, oz8.url, oz9.url, ozDemo.url, oz10.url, oz11.url, oz12.url, oz13.url],
  },
  {
    slug: "credit-calc",
    title: "Оптимизация UX на основе гипотез: кредитный калькулятор",
    caption: "Кейс-стади по улучшению пользовательского опыта",
    tags: ["UX", "Продуктовые гипотезы", "Оценка рисков"],
    cover: ccCover.url,
    images: [cc11.url, cc12.url, cc13.url, cc14.url, cc20.url, cc21.url, cc22.url, cc23.url, cc24.url, cc25.url, cc26.url, cc27.url, cc28.url, cc29.url],
  },
  {
    slug: "samozanyatiy-desktop",
    title: "Редизайн десктоп-версии личного кабинета самозанятого",
    caption: "Проектирование интерфейса под паттерны и сценарии десктопных пользователей",
    tags: ["UX", "UI", "Редизайн", "Концепт", "Десктоп"],
    cover: szCover.url,
    hover: szHover.url,
    images: [sz2.url, sz3.url, sz4.url, sz5.url, sz6.url, sz7.url, sz8.url, sz9.url, sz10.url, sz11.url, sz12.url],
  },
];

const uiExperiments: Experiment[] = [
  {
    slug: "fitness-app",
    title: "Фитнес-приложение",
    caption: "Концепт мобильного приложения для бронирования тренировок",
    tags: ["Mobile", "UI", "Концепт"],
    cover: fitnessApp1.url,
    images: [fitnessApp1.url, fitnessApp2.url],
  },
  {
    slug: "vpn-interface",
    title: "VPN interface",
    caption: "Концепт интерфейса VPN-приложения: анимации подключения и\u00a0выбор сервера",
    tags: ["UI", "Mobile", "Анимация", "Концепт"],
    images: [vpnCombo.url, vpnOff.url, vpn3.url],
    dark: true,
  },
  {
    slug: "task-manager-styles",
    title: "Концепт приложения в разных стилях",
    caption: "Главная и календарь таск-менеджера: версии для широкой аудитории и для разработчиков",
    tags: ["UI", "Mobile", "Концепт"],
    cover: tmLight.url,
    images: [tmCover.url, tmLight.url, tmFrame76.url],
  },
];



export function ExperimentModal({
  experiment,
  onClose,
}: {
  experiment: Experiment;
  onClose: () => void;
}) {
  const [popupIdx, setPopupIdx] = useState(0);

  useEffect(() => {
    const total = experiment.images.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setPopupIdx((i) => (i + 1) % total);
      if (e.key === "ArrowLeft") setPopupIdx((i) => (i - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [experiment, onClose]);

  return (
    <div className="experiments__modal" onClick={onClose} role="dialog" aria-modal="true">
      <button type="button" className="experiments__close" onClick={(event) => { event.stopPropagation(); onClose(); }} aria-label="Закрыть">×</button>
      <div className="experiments__modal-inner" onClick={(event) => event.stopPropagation()}>
        {/\.(mov|mp4|webm)$/i.test(experiment.images[popupIdx]) ? (
          <video src={experiment.images[popupIdx]} className="experiments__modal-img" controls autoPlay loop muted playsInline />
        ) : (
          <img src={experiment.images[popupIdx]} alt={experiment.title} className="experiments__modal-img" />
        )}
        {experiment.images.length > 1 && (
          <>
            <button type="button" className="experiments__nav experiments__nav--prev" onClick={() => setPopupIdx((i) => (i - 1 + experiment.images.length) % experiment.images.length)} aria-label="Предыдущий слайд">‹</button>
            <button type="button" className="experiments__nav experiments__nav--next" onClick={() => setPopupIdx((i) => (i + 1) % experiment.images.length)} aria-label="Следующий слайд">›</button>
            <div className="experiments__dots">
              {experiment.images.map((_, i) => (
                <button key={i} type="button" className={`experiments__dot${i === popupIdx ? " experiments__dot--active" : ""}`} onClick={() => setPopupIdx(i)} aria-label={`Слайд ${i + 1}`} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function Experiments() {
  const { lang } = useLang();
  const isEn = lang === "en";
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const openExp = uiExperiments.find((e) => e.slug === openSlug) || null;

  return (
    <section className="other-projects experiments" id="section-experiments">
      <h2 className="other-projects__title ui-exp__title">
        {isEn ? EN_EXPERIMENTS_SECTION.uiTitle : "UI-эксперименты"}
      </h2>
      <div className="ui-exp">
        <div className="ui-exp__track">
          {uiExperiments.map((exp) => {
            const t = (isEn && EN_UI_EXPERIMENTS[exp.slug]) || exp;
            const e = { ...exp, title: t.title, caption: t.caption, tags: t.tags };
            return (
            <button
              key={e.slug}
              type="button"
              className="ui-exp__card"
              onClick={() => {
                setOpenSlug(e.slug);
              }}
            >
              <div className={`ui-exp__image${e.dark ? " ui-exp__image--black" : ""}`}>
                {e.dark ? (
                  <div className="ui-exp__videos">
                    {e.images.map((src) =>
                      /\.(mov|mp4|webm)$/i.test(src) ? (
                        <video key={src} src={src} autoPlay loop muted playsInline />
                      ) : (
                        <img key={src} src={src} alt="" loading="lazy" />
                      )
                    )}
                  </div>
                ) : (
                  <img src={e.cover ?? e.images[0]} alt={e.title} loading="lazy" />
                )}
              </div>
              <div className="ui-exp__text">
                <h3 className="other-projects__card-title">{e.title}</h3>
                <p className="main-case__desc">{e.caption}</p>
                <div className="other-projects__tags main-case__tags">
                  {e.tags.map((tag) => (
                    <span key={tag} className="other-projects__tag">#{tag}</span>
                  ))}
                </div>
              </div>
            </button>
            );
          })}
        </div>
      </div>



      {openExp && <ExperimentModal experiment={openExp} onClose={() => setOpenSlug(null)} />}
    </section>
  );
}
