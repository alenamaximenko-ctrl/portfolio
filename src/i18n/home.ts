/** English copy for the home page. */

export const EN = {
  title: "Alena Maximenko",
  heroIntro:
    "Product designer with a strong background in graphic and information design (5+ years of experience). I'm most driven by EdTech, TravelTech and internal B2E services that make teamwork simple and transparent.",
  companyExperience:
    "I've worked on educational, IR and HR products for large companies, including VK, Gazprom, Polyus, Magnit and PhosAgro.",
  about: "About me",
  cv: "CV",
  behance: "Behance",
  jumps: {
    "section-cases": "Cases",
    "section-skills": "Skills",
    "section-other": "Other projects",
  } as Record<string, string>,
  footer: {
    cooperation: "I'd be happy to collaborate",
    write: "Get in touch",
    backTop: "Back to top",
  },
  loading: "Loading...",
};

/** Home page cards: tags (first = company), title, description. */
export type HomeCardCopy = { tags: string[]; title: string; description: string };

export const HOME_CARDS: Record<string, { ru: HomeCardCopy; en: HomeCardCopy }> = {
  vicv: {
    ru: {
      tags: ["ViCV", "UX", "AI"],
      title: "Как\u00a0зумеры ищут работу — и как им в этом помочь",
      description:
        "Перестроила онбординг для\u00a0соискателей и\u00a0работодателей: поиск работы до\u00a0заполнения анкеты, подсказки для\u00a0видеовизитки и\u00a0AI-автозаполнение профиля компании.",
    },
    en: {
      tags: ["ViCV", "UX", "AI"],
      title: "How Gen\u00a0Z finds work — and how to help them get\u00a0there",
      description:
        "Redesigned onboarding for job seekers and employers, bringing job discovery before profile completion, adding guidance for video introductions, and introducing AI-powered company profiles.",
    },
  },
  "ozon-buyer-portrait": {
    ru: {
      tags: ["Ozon Seller", "UX", "Data"],
      title: "Кто все эти люди и почему они покупают?",
      description:
        "Превратила данные о\u00a0покупателях в\u00a0интерфейс аналитики для\u00a0решений об\u00a0ассортименте и\u00a0продвижении. Решение заняло 2-е место в\u00a0Ozon Product Design Challenge.",
    },
    en: {
      tags: ["Ozon Seller", "UX", "Data"],
      title: "Who’s buying — and what makes them buy?",
      description:
        "Turned customer data into an analytics interface to guide assortment and marketing decisions. Awarded 2nd place in the Ozon Product Design Challenge.",
    },
  },
  "samozanyatiy-desktop": {
    ru: {
      tags: ["Кабинет самозанятого", "UX", "UI"],
      title: "Сам себе бухгалтер — на\u00a0большом экране",
      description:
        "Переосмыслила кабинет под сценарии работы за\u00a0компьютером: оплата налогов, анализ доходов и\u00a0поиск документов — с\u00a0учётом задач самозанятых, работающих с\u00a0компаниями.",
    },
    en: {
      tags: ["Self-Employed Dashboard", "UX", "UI"],
      title: "Your own accountant — on a\u00a0bigger screen",
      description:
        "Rethought the dashboard for desktop workflows: paying taxes, tracking income, and finding documents, with a focus on self-employed professionals working with businesses.",
    },
  },
  aviasales: {
    ru: {
      tags: ["Aviasales", "UX", "Research"],
      title: "Как\u00a0улететь туда, не\u00a0зная куда",
      description:
        "Спроектировала поиск путешествий по\u00a0интересам и\u00a0бюджету с\u00a0расчётом стоимости билетов и\u00a0проживания. В\u00a0тесте прототипа 93% участников справились с\u00a0задачей выбора поездки.",
    },
    en: {
      tags: ["Aviasales", "UX", "Research"],
      title: "Ready to fly, but not sure where?",
      description:
        "Designed travel discovery around interests and budget, with combined flight and accommodation estimates. In prototype testing, 93% of participants successfully completed the trip-selection task.",
    },
  },
  museum: {
    ru: {
      tags: ["Museum Pass", "UX", "UI"],
      title: "Посмотреть дворец султана и\u00a0не\u00a0разориться",
      description:
        "Объединила поиск музеев, бронирование и\u00a0аудиогиды в\u00a0одном приложении. Спроектировала калькулятор, который помогает выбрать между разовыми билетами и\u00a0абонементом.",
    },
    en: {
      tags: ["Museum Pass", "UX", "UI"],
      title: "Explore a\u00a0sultan’s palace without breaking the bank",
      description:
        "Brought museum discovery, booking, and audio guides into one app. Designed a savings calculator to help visitors choose between individual tickets and a museum pass.",
    },
  },
  "credit-calc": {
    ru: {
      tags: ["Кредитный калькулятор", "UX", "UI"],
      title: "Сначала посчитать, потом решиться",
      description:
        "Спроектировала подбор срока кредита под комфортный ежемесячный платёж. Приоритезировала изменения с\u00a0учётом рисков для\u00a0конверсии и\u00a0подготовила план их проверки через A/B-тесты.",
    },
    en: {
      tags: ["Loan Calculator", "UX", "UI"],
      title: "Do the maths. Then make the\u00a0call.",
      description:
        "Designed a way to choose a loan term based on an affordable monthly payment. Prioritised changes with conversion risks in mind and developed an A/B testing plan to validate them.",
    },
  },
};

export const EN_UI_EXPERIMENTS: Record<
  string,
  { title: string; caption: string; tags: string[] }
> = {
  "fitness-app": {
    title: "Fitness app",
    caption: "A mobile app concept for booking workouts",
    tags: ["Mobile", "UI", "Concept"],
  },
  "vpn-interface": {
    title: "VPN interface",
    caption:
      "A VPN app interface concept: connection animations and server selection",
    tags: ["UI", "Mobile", "Animation", "Concept"],
  },
  "task-manager-styles": {
    title: "One app concept in different styles",
    caption:
      "Home screen and calendar of a task manager: versions for a broad audience and for developers",
    tags: ["UI", "Mobile", "Concept"],
  },
};

export const EN_EXPERIMENTS_SECTION = {
  uiTitle: "UI experiments",
};

export const EN_SKILLS = [
  {
    title: "Hard Skills",
    subtitle: "Product UX/UI",
    items: [
      {
        term: "UX design",
        desc: "Building user flows for complex interfaces.",
      },
      {
        term: "UX research",
        desc: "In-depth interviews, surveys, audience segmentation.",
      },
      {
        term: "Working with data",
        desc: "Forming and validating hypotheses based on metrics, analysing test results.",
      },
      { term: "Audience analysis", desc: "Roles and scenarios (JTBD)." },
      {
        term: "English and UX writing",
        desc: "Interface copy in Russian and English (B2+).",
      },
    ],
  },
  {
    title: "Soft Skills",
    subtitle: "Process and mindset",
    items: [
      {
        term: "Self-management",
        desc: "Initiative, autonomy in running tasks and keeping deadlines.",
      },
      {
        term: "Product mindset",
        desc: "Researching user needs and global practice before starting.",
      },
      {
        term: "Working with uncertainty",
        desc: "Fast adaptation to changing inputs (startup experience).",
      },
      {
        term: "Synergy",
        desc: "Well-argued design decisions and effective work in cross-functional teams.",
      },
    ],
  },
  {
    title: "Stack and tools",
    subtitle: "Tools & Tech",
    items: [
      {
        term: "Figma",
        desc: "Design systems, Auto Layout, handing files over to development.",
      },
      { term: "Adobe CS", desc: "An old friend is better than two new ones." },
      {
        term: "AI Workflow",
        desc: "Google AI Studio (copy, prompts, analysis), Gemini, ChatGPT, Perplexity, Lovable (quick prototypes), Claude (everything else).",
      },
      {
        term: "Data Visualization",
        desc: "Professional visualisation of large data sets and infographics of any complexity.",
      },
    ],
  },
];

export const EN_OTHER_PROJECTS_SECTION = {
  title: "Data visualisation projects",
  role: "Projects where I worked as a designer, infographic designer, analyst or art director.",
  more: "Show three more projects",
  less: "Collapse",
  allOnBehance: "All projects on Behance",
};

export const EN_OTHER_PROJECTS: Record<
  string,
  { title: string; caption: string; tags: string[] }
> = {
  "vk-annual-report": {
    title: "VK annual report",
    caption: "An interactive report on the company's results",
    tags: ["Infographics", "DataViz", "Annual report"],
  },
  "magnit-investor": {
    title: "Magnit: investor presentation",
    caption: "Still used by the company in one form or another",
    tags: ["Retail", "Finance", "Business presentation"],
  },
  "annual-reports-giants": {
    title: "Annual reports of international giants",
    caption:
      "Annual reports of different years for Gazprom, Evraz, Novatek, PhosAgro and other companies",
    tags: ["Energy", "Industry", "DataViz", "ESG"],
  },
  "invest-spb": {
    title: "Saint Petersburg investment guide",
    caption: "A booklet for SPIEF",
    tags: ["Public sector", "Investment", "Place branding"],
  },
  "moscow-urban-forum": {
    title: "Data visualisation for research",
    caption: "Moscow Urban Forum presentation",
    tags: ["Urbanism", "Forums", "Events"],
  },
  "big-book-infographics": {
    title: "The big book of infographics",
    caption: "For the EAS forum",
    tags: ["DataViz", "Analytics", "Publishing design"],
  },
};
