import { Link, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { loadPages } from "@/lib/content";
import NotionRenderer, { applyNbsp, TEXT_OVERRIDES } from "@/components/NotionRenderer";
import OtherProjects from "@/components/OtherProjects";
import Skills from "@/components/Skills";
import Experiments from "@/components/Experiments";
import MainCases, { extractMainCases } from "@/components/MainCases";
import { toast } from "sonner";
import { useState } from "react";
import { ArrowDown, ChevronDown } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";
import { useLang, type Lang } from "@/i18n/lang";
import { EN } from "@/i18n/home";
import vkLogo from "@/assets/logos/vk.png";
import gazpromLogo from "@/assets/logos/gazprom.png.asset.json";
import polyusLogo from "@/assets/logos/polyus.png";
import magnitLogo from "@/assets/logos/magnit.png";
import phosagroLogo from "@/assets/logos/phosagro.png.asset.json";

const COMPANY_LOGOS: Record<string, string> = {
  "VK": vkLogo,
  "Газпром": gazpromLogo.url,
  "Полюс": polyusLogo,
  "Магнит": magnitLogo,
  "ФосАгро": phosagroLogo.url,
  "Gazprom": gazpromLogo.url,
  "Polyus": polyusLogo,
  "Magnit": magnitLogo,
  "PhosAgro": phosagroLogo.url,
};

function renderWithLogos(text: string): React.ReactNode[] {
  const names = Object.keys(COMPANY_LOGOS);
  const re = new RegExp(`(${names.join("|")})`, "g");
  const parts = text.split(re);
  return parts.map((part, i) => {
    if (COMPANY_LOGOS[part]) {
      return (
        <span key={i} className="company-chip">
          <img
            src={COMPANY_LOGOS[part]}
            alt={part}
            className="company-chip__logo"
            loading="lazy"
          />
          <span>{part}</span>
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function applyOverrides(text: string): string {
  if (TEXT_OVERRIDES[text] !== undefined) return TEXT_OVERRIDES[text];
  const stripped = text.replace(/\u00A0/g, " ");
  for (const [k, v] of Object.entries(TEXT_OVERRIDES)) {
    if (k.replace(/\u00A0/g, " ") === stripped) return v;
  }
  return text;
}

const HERO_INTRO_TEXT =
  "Продуктовый дизайнер с\u00a0сильным бэкграундом в\u00a0графическом и\u00a0информационном дизайне (опыт 5+ лет). Больше всего меня драйвят направления EdTech, TravelTech, а также внутренние B2E-сервисы, которые делают взаимодействие внутри команд удобным и прозрачным.";

const COMPANY_EXPERIENCE_TEXT =
  "Работала с\u00a0образовательными, IR и\u00a0HR продуктами для\u00a0крупных компаний, включая VK, Газпром,\u00a0Полюс,\u00a0Магнит и\u00a0ФосАгро.";

function HeroIntro() {
  const { lang } = useLang();
  if (lang === "en") return <p className="hero-intro hero-intro--sm">{EN.heroIntro}</p>;
  return <p className="hero-intro hero-intro--sm">{applyNbsp(HERO_INTRO_TEXT)}</p>;
}

function CompanyExperience() {
  const { lang } = useLang();
  return (
    <section className="experience-section">
      <p className="experience-text">
        {lang === "en"
          ? renderWithLogos(EN.companyExperience)
          : renderWithLogos(COMPANY_EXPERIENCE_TEXT)}
      </p>
    </section>
  );
}







const ROOT_PAGE_ID = "319d71bdb1e0803fad99d96c175cea66";

const CV_URL = "https://docs.google.com/document/d/1X3d8y8wNqAAr2otGXOgdQe0eXSPMKYF4CKzSnf07Hec/edit?usp=sharing";

// IDs of legacy "Hard Skills" / "Soft Skills" blocks in the Notion source
// that are now replaced by the local <Skills /> component.
const LEGACY_SKILLS_BLOCK_IDS = new Set([
  "31ad71bd-b1e0-80a5-a61e-f46d0643d2bf", // 🛠 Hard Skills heading
  "31ad71bd-b1e0-801d-a65b-c82c636ecc65",
  "31ad71bd-b1e0-806e-a062-f63a3289ad11",
  "31ad71bd-b1e0-8082-abe2-c889bfe6cba3",
  "31ad71bd-b1e0-805d-b212-d3950b7d0502",
  "31ad71bd-b1e0-80e8-b900-ed8663ce6970",
  "31ad71bd-b1e0-80d6-a087-db4c07230ba5", // 🧠 Soft Skills heading
  "31ad71bd-b1e0-801e-8cab-cb8d36e073a1",
  "31ad71bd-b1e0-802a-92f4-fbb2b365d1ec",
  "31ad71bd-b1e0-803f-b9b5-e96bbbf356d1",
  "31ad71bd-b1e0-804b-a847-de76ca90ac0a",
  "31ad71bd-b1e0-8036-b0aa-d0cdef3ad67d",
]);

function filterLegacySkills(blocks: any[]): any[] {
  if (!Array.isArray(blocks)) return blocks;
  return blocks.filter((b) => !LEGACY_SKILLS_BLOCK_IDS.has(b?.id));
}

interface ContactLink {
  label: string;
  href: string;
  emoji: string;
}

function extractContactLinks(blocks: any[]): { links: ContactLink[]; rest: any[] } {
  if (!Array.isArray(blocks)) return { links: [], rest: blocks };

  const contactBlockId = "31ad71bd-b1e0-809d-b92f-f2a1385a4d09";
  const contactBlock = blocks.find((b) => b?.id === contactBlockId);
  const rest = blocks.filter((b) => b?.id !== contactBlockId);

  if (!contactBlock || contactBlock.type !== "column_list") return { links: [], rest: blocks };

  const links: ContactLink[] = [];
  const columns = contactBlock.children || [];

  for (const col of columns) {
    const paragraphs = col.children || [];
    for (const p of paragraphs) {
      const richText = p?.paragraph?.rich_text || [];
      if (richText.length === 0) continue;
      const fullText = richText.map((t: any) => t.plain_text).join("").trim();
      if (!fullText) continue;

      const firstLink = richText.find((t: any) => t.href);
      let href = firstLink?.href || "";
      let label = fullText;

      // CV column has no link — inject the Google Docs URL
      if (!href && label.toLowerCase() === "cv") {
        label = "CV";
        href = CV_URL;
      }
      if (!href) continue;

      // Clean up Behance label
      if (label.toLowerCase().includes("behance")) {
        label = "Behance";
      }

      let emoji = "🔗";
      if (label.toLowerCase().includes("cv")) emoji = "📄";
      else if (href.includes("t.me") || href.includes("telegram")) emoji = "📱";
      else if (href.startsWith("mailto:")) emoji = "✉️";
      else if (href.includes("behance")) emoji = "🎨";

      links.push({ label, href, emoji });
    }
  }

  return { links, rest };
}

function TelegramIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.64 8.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.72-2.49 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
    </svg>
  );
}

function MailIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

function ContactLinks({ links }: { links: ContactLink[] }) {
  const { lang, setLang } = useLang();
  const isEn = lang === "en";
  const label = (l: ContactLink) => {
    if (!isEn) return l.label;
    if (l.label === "Резюме") return EN.cv;
    return l.label;
  };
  const iconLinks = links.filter(
    (link) =>
      link.href.includes("t.me") ||
      link.href.includes("telegram") ||
      link.href.startsWith("mailto:")
  );
  const textLinks = links.filter(
    (link) =>
      !link.href.includes("t.me") &&
      !link.href.includes("telegram") &&
      !link.href.startsWith("mailto:") &&
      !link.href.includes("behance")
  );

  return (
    <div className="notion-contact-links">
      {textLinks.map((link) => (
        <a
          key={link.href + link.label}
          href={link.href}
          target={link.href.startsWith("mailto:") ? undefined : "_blank"}
          rel={
            link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"
          }
          className="notion-contact-link"
        >
          <span className="notion-contact-link__emoji">{link.emoji}</span>
          <span>{label(link)}</span>
        </a>
      ))}
      <Link to="/about" className="notion-contact-link">
        <span className="notion-contact-link__emoji">🙋‍♀️</span>
        <span>{isEn ? EN.about : "Обо мне"}</span>
      </Link>
      {iconLinks.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target={link.href.startsWith("mailto:") ? undefined : "_blank"}
          rel={
            link.href.startsWith("mailto:")
              ? undefined
              : "noopener noreferrer"
          }
          className="notion-contact-link notion-contact-link--icon"
          aria-label={link.label}
        >
          {link.href.startsWith("mailto:") ? (
            <MailIcon size={19} />
          ) : (
            <TelegramIcon size={29} />
          )}
        </a>
      ))}
      <div className="lang-select">
        <select
          className="lang-select__select"
          value={lang}
          onChange={(e) => setLang(e.target.value as Lang)}
          aria-label="Language"
        >
          <option value="ru">RU</option>
          <option value="en">EN</option>
        </select>
        <ChevronDown
          className="lang-select__icon"
          size={14}
          strokeWidth={2.5}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

function SectionJumps() {
  const { lang } = useLang();
  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const items = [
    { id: "section-cases", label: "Кейсы" },
    { id: "section-skills", label: "Скиллы" },
    { id: "section-other", label: "Другие проекты" },
  ];
  return (
    <nav className="section-jumps">
      {items.map((it) => (
        <a key={it.id} href={`#${it.id}`} onClick={jump(it.id)} className="section-jumps__link">
          {lang === "en" ? EN.jumps[it.id] ?? it.label : it.label}
          <ArrowDown className="section-jumps__icon" size={14} strokeWidth={2.5} />
        </a>
      ))}
    </nav>
  );
}



function PageFooter() {
  const { lang } = useLang();
  const isEn = lang === "en";
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="page-footer">
      <p className="page-footer__cooperation">{isEn ? EN.footer.cooperation : applyNbsp("Буду рада сотрудничеству")}</p>
      <p className="page-footer__write">
        <a href="mailto:alenamaximenko@gmail.com" className="page-footer__link">
          {isEn ? EN.footer.write : applyNbsp("Пишите")}
        </a>
      </p>
      <button
        type="button"
        onClick={scrollToTop}
        className="page-footer__back-top"
      >
        {isEn ? EN.footer.backTop : applyNbsp("Вернуться к началу")}
      </button>
    </footer>
  );
}

export default function Index() {
  const { lang } = useLang();
  const isEn = lang === "en";
  const [searchParams] = useSearchParams();
  const isAdmin = searchParams.get("admin") === "true";

  const { data: allPages } = useQuery({
    queryKey: ["notion-pages"],
    queryFn: async () => {
      return loadPages();
    },
  });

  const rootPage = allPages?.find(
    (p) => p.page_id.replace(/-/g, "") === ROOT_PAGE_ID.replace(/-/g, "")
  );

  const pagesMap: Record<string, { title: string; blocks: any[] }> = {};
  allPages?.forEach((p) => {
    pagesMap[p.page_id.replace(/-/g, "")] = {
      title: p.title || "Untitled",
      blocks: p.content_json as any[],
    };
  });

  // Extract contact links once at component scope so the Behance href can be
  // passed to the "Other projects" section.
  const allBlocks = rootPage ? filterLegacySkills(rootPage.content_json as any[]) : [];
  const h1Idx = allBlocks.findIndex((b: any) => b?.type === "heading_1");
  const beforeRaw = h1Idx >= 0 ? allBlocks.slice(0, h1Idx) : allBlocks;
  const { links } = extractContactLinks(beforeRaw);
  const after = h1Idx >= 0 ? allBlocks.slice(h1Idx + 1) : [];
  const behanceHref = links.find((l) => l.href.includes("behance"))?.href;


  return (
    <div className="notion-page">

      {!allPages ? (
        <div className="notion-loading">{isEn ? EN.loading : "Загрузка..."}</div>
      ) : !rootPage ? (
        <div className="notion-empty">
          <p>Контент пока не загружен.</p>
          
        </div>
      ) : (
        <>
          {(() => {
            const { cases, caseBlockIds } = extractMainCases(after);
            const afterFiltered = after.filter(
              (b: any) => !caseBlockIds.has(b.id)
            );
            return (
              <>
                <div className="notion-header">
                  <div className="notion-header__top">
                    <h1 className="notion-page-title">{isEn ? EN.title : rootPage.title}</h1>
                    <ContactLinks links={links} />
                  </div>
                  <div className="notion-profile-photo">
                    <img
                      src={profilePhoto}
                      alt={rootPage.title || ''}
                      className="notion-profile-img"
                    />
                  </div>
                  <div className="notion-intro-text">
                    <HeroIntro />
                  </div>
                  <SectionJumps />
                </div>

                <div id="section-cases">
                  <MainCases cases={cases} />
                </div>
                {!isEn && afterFiltered.length > 0 && (
                  <NotionRenderer blocks={afterFiltered} pages={pagesMap} />
                )}
              </>
            );
          })()}
          <div id="section-experiments">
            <Experiments />
          </div>
          <div id="section-skills">
            <Skills />
          </div>
          <CompanyExperience />
          <div id="section-other">
            <OtherProjects behanceHref={behanceHref} />
          </div>
          <PageFooter />
        </>
      )}
    </div>
  );
}
