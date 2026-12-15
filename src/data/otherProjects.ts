import vkCover from "@/assets/vk-annual/cover.png.asset.json";
import vkP12 from "@/assets/vk-annual/p12.jpg.asset.json";
import vkP13 from "@/assets/vk-annual/p13.jpg.asset.json";
import vkP14 from "@/assets/vk-annual/p14.jpg.asset.json";
import vkP16 from "@/assets/vk-annual/p16.jpg.asset.json";
import vkP18 from "@/assets/vk-annual/p18.jpg.asset.json";
import vkP19 from "@/assets/vk-annual/p19.jpg.asset.json";
import vkP20 from "@/assets/vk-annual/p20.jpg.asset.json";

export interface SubProject {
  slug: string;
  title: string;
  cover?: string;
  images: string[];
}

export interface OtherProject {
  slug: string;
  title: string;
  client: string;
  tags: string[];
  description: string;
  behanceUrl?: string;
  cover: string;
  images: string[];
  /** If present, project is a hub: header image + nav grid of subProjects. */
  caption?: string;
  hub?: {
    headerImage: string;
    subProjects: SubProject[];
  };
}

const sputnikImages = [
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e24be0124511917.61058ee6d4a78.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/fdf45d124511917.61058642ecf64.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9dc577124511917.61058642ec162.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/cf498b124511917.61058642eb8e3.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/277068124511917.61058642eb2ea.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ee8efe124511917.61058ee6d52ec.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ed039a124511917.61058642ec799.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/906ca9124511917.61058642eab11.jpg",
];

const magnitImages = [
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2bea3691743451.5e39be534a219.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/070d1791743451.5e39be534b6d7.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/8bcbdc91743451.5e39be534746f.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e5e04a91743451.5e39be5348b9e.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9ac7b291743451.5e39be534aff8.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/63f2e191743451.5e39be5349c1c.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/34013491743451.5e39be53485b0.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2b7c7691743451.5e39be53492ef.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/84a7be91743451.5e39bfb14c269.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/18abd391743451.5e39be5347df4.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ac946091743451.5e39be534bcba.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/7ba1f091743451.5e39be5346c12.png",
];

// 6 изображений из проекта International Giants на Behance
const giantsImages = [
  
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c73e5590990043.5e26bdb5b70e4.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/969fda90990043.5e26bdb5b7892.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/3bd72c90990043.5e261e3fde8a0.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2d536e90990043.5e261e3fdfb00.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b9937390990043.5e261e3fe0471.png",
];

// Изображения для отдельного отчёта ФосАгро (Annual report with 3d infographics)
const phosagroImages = [
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9ecb6367007575.5b744876453b9.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/8f0dec67007575.5b73f5458911f.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1d327167007575.5b72fadf0fafe.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/26545767007575.5b72fadf0eab6.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ad1a7667007575.5b508e3b35f95.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/595bd667007575.5b506cbe266e3.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/0d4c8467007575.5b51d922474e8.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a850a167007575.5b506cbe254f8.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/22adf467007575.5b741f899c017.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b1308c67007575.5b72fadf0f284.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/3eb5d667007575.5b3ba00bbe98c.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1ac7eb67007575.5b2bacb497570.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b29f5867007575.5b3ba7758aec2.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a523e967007575.5b3ba7758a236.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f49b6067007575.5b571816a068a.png",
];

// СПб — пропустить первое изображение (по требованию)
const spbAll = [
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/73180870218281.5bb20176705c5.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/0126b970218281.5ba4c78b36184.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9b6d5f70218281.5ba38cf5da8dd.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ba42c570218281.5ba38cf5d9f02.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/42cf3a70218281.5ba4d5f4494c4.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/7bc0e670218281.5ba38cf5d87a3.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/20888870218281.5bbdd9e6895be.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/717dd870218281.5bc065f9bf3fb.jpg",
];
// Удаляем первое изображение
const spbImages = spbAll.slice(1);

const urbanImages = [
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/bce0e773474325.5c9b7645e9d2d.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/21753573474325.5c0a68505dec4.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/5d557773474325.5c0a68505c824.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ced1a873474325.5c0a68505e6c7.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/4d396d73474325.5c0a68505be0e.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e0aac173474325.5c0a685059b54.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/61f27573474325.5c0a68505914c.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ef60d573474325.5c136d79c4402.jpg",
];

const bigBookAll = [
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f9543a65882391.5b1f667380bad.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c277af65882391.5b1f667380642.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/4f13a465882391.5b06a30b2e5fc.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2d419165882391.5b058005555b9.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/686f1d65882391.5b1e5896aec98.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f8ce0365882391.5b0571ebb2fee.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f035dd65882391.5b1e627907174.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a59aa065882391.5b05800554e91.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/5b3f8f65882391.5b05800553e46.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/81a13b65882391.5b05800554448.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1a7b5d65882391.5b058005549f5.png",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/7d354f65882391.5b1e8bf68d34f.png",
];
const bigBookImages = bigBookAll.slice(3);

// Подкейсы хаба «Годовые отчёты»
// Газпром→img2, ЕВРАЗ→img3, Новатэк→img4, Nord Gold→img5, НЛМК→img6, ФосАгро→отдельный набор
const giantsSubProjects: SubProject[] = [
  { slug: "gazprom",  title: "Газпром",  images: [giantsImages[0]] },
  { slug: "evraz",    title: "ЕВРАЗ",    images: [giantsImages[1]] },
  { slug: "novatek",  title: "Новатэк",  images: [giantsImages[2]] },
  { slug: "nordgold", title: "Nord Gold", images: [giantsImages[3]] },
  { slug: "nlmk",     title: "НЛМК",     images: [giantsImages[4]] },
  {
    slug: "phosagro",
    title: "ФосАгро",
    cover: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ad1a7667007575.5b508e3b35f95.jpg",
    images: phosagroImages,
  },
];

export const otherProjects: OtherProject[] = [
  {
    slug: "vk-annual-report",
    title: "Годовой отчёт VK",
    caption: "Интерактивный отчёт по результатам работы",
    client: "VK",
    tags: ["Инфографика", "DataViz", "Годовой отчёт"],
    description:
      "Интерактивный годовой отчёт по результатам работы компании: визуализация ключевых метрик, продуктовых направлений и обновлений.",
    // behanceUrl removed — not a real project link
    cover: vkCover.url,
    images: [vkP13.url, vkP14.url, vkP16.url, vkP18.url, vkP19.url, vkP20.url, vkP12.url],
  },
  {
    slug: "magnit-investor",
    title: "Магнит: инвесторская презентация",
    caption: "Используется компанией в том или ином виде до сих пор",
    client: "ПАО «Магнит»",
    tags: ["Ритейл", "Финансы", "Бизнес-презентация"],
    description:
      "Проектирование структуры данных и дизайна презентации для международного инвестиционного сообщества.",
    behanceUrl:
      "https://www.behance.net/gallery/91743451/Infographics-for-Investor-Presentation",
    cover: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/63f2e191743451.5e39be5349c1c.png",
    images: magnitImages,
  },
  {
    slug: "annual-reports-giants",
    title: "Годовые отчёты международных гигантов",
    caption: "ГО разных лет для Газпрома, Евраза, Новатэка, Фосагро и других компаний",
    client: "Росатом, Роснефть, Интер РАО, ФосАгро и др.",
    tags: ["Энергетика", "Промышленность", "DataViz", "ESG"],
    description:
      "Арт-дирекшн и сложная визуализация данных для годовой отчётности крупнейших корпораций.",
    behanceUrl:
      "https://www.behance.net/gallery/90990043/Annual-reports-Infographics-International-Giants",
    cover: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ad1a7667007575.5b508e3b35f95.jpg",
    images: giantsImages,
    hub: {
      headerImage: "",
      subProjects: giantsSubProjects,
    },
  },
  {
    slug: "invest-spb",
    title: "Инвестиционный гайд Санкт-Петербурга",
    caption: "Буклет для ПМЭФ",
    client: "Комитет по инвестициям Санкт-Петербурга",
    tags: ["Госсектор", "Инвестиции", "Территориальный брендинг"],
    description:
      "Инвестиционный гид, раскрывающий экономический потенциал региона для иностранных инвесторов.",
    behanceUrl: "https://www.behance.net/gallery/70218281/INVEST-IN-SPB",
    cover: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ba42c570218281.5ba38cf5d9f02.jpg",
    images: spbImages,
  },
  {
    slug: "moscow-urban-forum",
    title: "Визуализация данных для исследования",
    caption: "Презентация Московского урбанистического форума",
    client: "Moscow Urban Forum",
    tags: ["Урбанистика", "Форумы", "Мероприятия"],
    description:
      "Создание визуального стиля и графическое сопровождение ключевых докладов крупнейшего форума по развитию мегаполисов.",
    behanceUrl:
      "https://www.behance.net/gallery/73474325/Urban-forum-presentation",
    cover: urbanImages[0],
    images: urbanImages,
  },
  {
    slug: "big-book-infographics",
    title: "Большая книга инфографики",
    caption: "Для форума ЕАС",
    client: "Аналитическое агентство",
    tags: ["DataViz", "Аналитика", "Издательский дизайн"],
    description:
      "Систематизация огромных массивов данных и их трансформация в наглядные визуальные схемы для печатного издания.",
    behanceUrl:
      "https://www.behance.net/gallery/65882391/Big-book-with-infographics",
    cover: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/686f1d65882391.5b1e5896aec98.png",
    images: bigBookImages,
  },
];
