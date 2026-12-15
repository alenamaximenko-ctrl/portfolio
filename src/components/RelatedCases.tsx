import { Link } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { experiments, ExperimentModal } from "@/components/Experiments";
import selfEmployedCover from "@/assets/experiments/sz-cover.png.asset.json";
import vicvCover from "@/assets/vicv/cover-2.png.asset.json";
import museumCover from "@/assets/museum-cover.png.asset.json";
import aviasalesCover from "@/assets/aviasales-cover.png.asset.json";
import { useLang } from "@/i18n/lang";

type Key = "vicv" | "museum" | "aviasales" | "self-employed";

const CASES: Record<Key, { href: string; cover: string; ru: [string, string]; en: [string, string] }> = {
  "self-employed": {
    href: "",
    cover: selfEmployedCover.url,
    ru: ["Личный кабинет самозанятого", "Редизайн десктоп-версии под сценарии и привычки пользователей."],
    en: ["Self-employed personal account", "A desktop redesign for users’ workflows and habits."],
  },
  vicv: {
    href: "/case/vicv",
    cover: vicvCover.url,
    ru: ["ViCV: работа в\u00a0HoReCa без\u00a0резюме", "UX-аудит и\u00a0редизайн онбординга приложения для\u00a0поиска работы в\u00a0ресторанах и\u00a0отелях Европы."],
    en: ["ViCV: HoReCa jobs without a CV", "UX audit and onboarding redesign of a hiring app for restaurants and hotels in Europe."],
  },
  museum: {
    href: "/page/2eed71bdb1e080b7a93be08106afb88c",
    cover: museumCover.url,
    ru: ["Посмотреть дворец султана и\u00a0не\u00a0разориться", "Приложение для\u00a0посетителей музеев Турции: музейная карта, аудиогиды и\u00a0калькулятор стоимости."],
    en: ["See the Sultan's palace without going broke", "An app for museum visitors in Turkey: museum pass, audio guides and a visit cost calculator."],
  },
  aviasales: {
    href: "/page/2e0d71bdb1e08069a259ff87bb6efd55",
    cover: aviasalesCover.url,
    ru: ["Aviasales: как\u00a0улететь туда, не\u00a0зная куда", "Исследование и\u00a0прототип сценария поиска билетов для\u00a0тех, кто ещё не\u00a0выбрал направление."],
    en: ["Aviasales: flying somewhere without knowing where", "Research and a prototype of a ticket search flow for people who haven't picked a destination yet."],
  },
};

export default function RelatedCases({ items, copy }: { items: Key[]; copy?: Partial<Record<Key, { title: string; description: string }>> }) {
  const { lang } = useLang();
  const en = lang === "en";
  const [openSelfEmployed, setOpenSelfEmployed] = useState(false);
  const selfEmployed = experiments.find((item) => item.slug === "samozanyatiy-desktop");
  return (
    <section className="related-cases">
      <h2 className="related-cases__title">{en ? "Other projects" : "Другие проекты"}</h2>
      <div className="related-cases__grid">
        {items.map((k) => {
          const c = CASES[k];
          const [defaultTitle, defaultDesc] = en ? c.en : c.ru;
          const title = copy?.[k]?.title ?? defaultTitle;
          const desc = copy?.[k]?.description ?? defaultDesc;
          if (k === "self-employed") return (
            <Button key={k} variant="ghost" className="related-cases__card related-cases__card--button" onClick={() => setOpenSelfEmployed(true)}>
              <div className="related-cases__cover"><img src={c.cover} alt={title} loading="lazy" /></div>
              <h3 className="related-cases__card-title">{title}</h3>
              <p className="related-cases__desc">{desc}</p>
            </Button>
          );
          return (
            <Link key={k} to={c.href} className="related-cases__card">
              <div className="related-cases__cover"><img src={c.cover} alt={title} loading="lazy" /></div>
              <h3 className="related-cases__card-title">{title}</h3>
              <p className="related-cases__desc">{desc}</p>
            </Link>
          );
        })}
      </div>
      {openSelfEmployed && selfEmployed && <ExperimentModal experiment={selfEmployed} onClose={() => setOpenSelfEmployed(false)} />}
    </section>
  );
}
