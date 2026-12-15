import { MuseumTranslationProvider, MUSEUM_PAGE_IDS, AVIASALES_PAGE_IDS, useMuseumText } from "@/i18n/museum";
import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { loadPages } from "@/lib/content";
import NotionRenderer, { SubpageModal } from "@/components/NotionRenderer";
import Chapter2Renderer from "@/components/Chapter2Renderer";
import MuseumScenarios from "@/components/MuseumScenarios";
import MuseumIntroCards, { MUSEUM_INTRO_BLOCK_IDS } from "@/components/MuseumIntroCards";
import MuseumResearch, { MUSEUM_RESEARCH_IDS } from "@/components/MuseumResearch";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import museumBeforeImg from "@/assets/museum-before.png.asset.json";
import museumAfterImg from "@/assets/museum-after.png.asset.json";
import museumBeforeEnImg from "@/assets/museum-before-en.png.asset.json";
import museumAfterEnImg from "@/assets/museum-after-en.png.asset.json";
import { useLang } from "@/i18n/lang";
import ResearchCards from "@/components/ResearchCards";
import AboutProject, { ABOUT_BLOCK_IDS } from "@/components/AboutProject";
import ProblemIntro, { PROBLEM_BLOCK_IDS, MetricsSection } from "@/components/ProblemIntro";
import TestsSection from "@/components/TestsSection";
import RelatedCases from "@/components/RelatedCases";
import museumCover from "@/assets/museum-cover.png.asset.json";
import aviasalesCover from "@/assets/aviasales-cover.png.asset.json";
import profilePhoto from "@/assets/profile-photo.jpg";

const MUSEUM_PAGE_ID = "2eed71bdb1e080b7a93be08106afb88c";
const AVIASEL_PAGE_ID = "2e0d71bdb1e08069a259ff87bb6efd55";
const MUSEUM_DB_BLOCK_ID = "325d71bd-b1e0-80c7-970a-dc30f66ded1c";

const ROOT_PAGE_ID = "319d71bdb1e0803fad99d96c175cea66";

export default function NotionPage() {
  const { pageId } = useParams<{ pageId: string }>();
  return <MuseumTranslationProvider enabled={MUSEUM_PAGE_IDS.has((pageId || "").replace(/-/g, "")) || AVIASALES_PAGE_IDS.has((pageId || "").replace(/-/g, ""))}><NotionPageContent /></MuseumTranslationProvider>;
}

function NotionPageContent() {
  const t = useMuseumText();
  const { lang } = useLang();
  const { pageId } = useParams<{ pageId: string }>();
  const navigate = useNavigate();
  const [openSubpage, setOpenSubpage] = useState<string | null>(null);
  const isRootPage = pageId === ROOT_PAGE_ID;

  const { data: allPages } = useQuery({
    queryKey: ["notion-pages"],
    queryFn: async () => {
      return loadPages();
    },
  });

  const currentPage = allPages?.find(
    (p) => p.page_id.replace(/-/g, "") === pageId
  );

  const pagesMap: Record<string, { title: string; blocks: any[]; icon?: any }> = {};
  allPages?.forEach((p) => {
    pagesMap[p.page_id.replace(/-/g, "")] = {
      title: t(p.title || "Untitled"),
      blocks: p.content_json as any[],
      icon: (p as any).icon || null,
    };
  });

  // Determine back link - go to parent page or home
  const parentPageId = currentPage?.parent_page_id?.replace(/-/g, "");
  const backTo =
    parentPageId && parentPageId !== ROOT_PAGE_ID ? `/page/${parentPageId}` : "/";

  if (!allPages) {
    return (
      <div className="notion-page">
        <div className="notion-loading">{t("Загрузка...")}</div>
      </div>
    );
  }

  if (!currentPage) {
    return (
      <div className="notion-page">
        <Link to="/" className="notion-back-link">{t("← Назад")}</Link>
        <p className="notion-paragraph">{t("Страница не найдена.")}</p>
      </div>
    );
  }

  // Hidden block IDs (e.g. removed images)
  const hiddenBlockIds = new Set([
    '2fbd71bd-b1e0-8092-aeb3-f87bb4e95f7f', // Pink flamingo image
    '2f8d71bd-b1e0-8030-be75-f6b4e14de86b', // Aviasales: большая картинка после скринкаста
    '2f8d71bd-b1e0-804f-a38e-cdfa08ae444d', // Aviasales: большая картинка после скринкаста
    '2f7d71bd-b1e0-80ed-b1e6-e04037950b7c', // Aviasales: подзаголовок про user flow и прототип
    '2f9d71bd-b1e0-809c-94b8-e55f888842b0', // Aviasales: заголовок «Скринкаст финального решения»
    '2fbd71bd-b1e0-80f4-a188-de6fed1c55d6', // Aviasales: финальный скринкаст (перенесён наверх)
  ]);

  const filteredBlocks = (currentPage.content_json as any[]).filter(
    (block: any) => !hiddenBlockIds.has(block.id)
  );

  // Split blocks into chapters for Aviasales page
  const { beforeCh2, ch2Heading, ch2Blocks, bonusBlocks, afterCh2 } = splitChapter2(filteredBlocks);

  // Blocks replaced by the three research cards (Aviasales, Part 1)
  const researchBlockIds = new Set([
    "31ad71bd-b1e0-8068-993b-f6b789d8a2a4",
    "327d71bd-b1e0-801c-a418-fd9002cd1b8c",
    "327d71bd-b1e0-80ba-a5f1-d5edae828dfd",
    "2f7d71bd-b1e0-8086-90ff-e28dc731d0bf",
    "2f7d71bd-b1e0-803f-a75f-ca1dfae51129",
    "327d71bd-b1e0-80ae-acae-e5ff6eab5146",
    "2f7d71bd-b1e0-8056-9b67-ed394dd9ce84",
    "2f7d71bd-b1e0-808a-a487-dbf82579ff14",
    "2f8d71bd-b1e0-8034-b87f-fb8fce06d81c",
    "2f7d71bd-b1e0-802f-94d2-d7636fddd27c",
    "327d71bd-b1e0-80da-be20-ef60d9c9f9ca",
    "2f7d71bd-b1e0-8048-9e61-d171f5ae6762",
  ]);
  const researchIdx = beforeCh2.findIndex((b: any) => researchBlockIds.has(b.id));
  const hasResearchCards = researchIdx >= 0;
  const beforeResearch = hasResearchCards ? beforeCh2.slice(0, researchIdx) : beforeCh2;

  // Плашка «О проекте очень коротко» после блока «Какие метрики»
  const METRICS_BLOCK_ID = "2e0d71bd-b1e0-804f-b517-d020e6489de8";
  const aboutIds = new Set(ABOUT_BLOCK_IDS);
  const problemIds = new Set(PROBLEM_BLOCK_IDS);
  const metricsIdx = beforeResearch.findIndex((b: any) => b.id === METRICS_BLOCK_ID);
  const hasAbout = metricsIdx >= 0;
  const beforeAbout = hasAbout ? beforeResearch.slice(0, metricsIdx + 1) : beforeResearch;
  const problemIdx = beforeAbout.findIndex((b: any) => problemIds.has(b.id));
  const hasProblem = problemIdx >= 0;
  const headBlocks = hasProblem ? beforeAbout.slice(0, problemIdx) : beforeAbout;
  const problemBlocks = beforeAbout.filter((b: any) => problemIds.has(b.id));
  const afterProblem = hasProblem
    ? beforeAbout.slice(problemIdx).filter((b: any) => !problemIds.has(b.id))
    : [];
  const aboutBlocks = beforeResearch.filter((b: any) => aboutIds.has(b.id));
  const afterAbout = hasAbout
    ? beforeResearch.slice(metricsIdx + 1).filter((b: any) => !aboutIds.has(b.id))
    : [];
  const afterResearchAll = hasResearchCards
    ? beforeCh2.slice(researchIdx).filter((b: any) => !researchBlockIds.has(b.id))
    : [];

  // Blocks moved into the two-column "Часть 2: Тесты" layout
  const testsBlockIds = new Set([
    "327d71bd-b1e0-804e-bc29-dbc569926c0e",
    "2f8d71bd-b1e0-80a0-8782-f1823bdd55d0",
    "2f8d71bd-b1e0-8051-9a53-cdd38a768465",
    "2f8d71bd-b1e0-8060-8e65-c5dcb42cdbe2",
    "2f8d71bd-b1e0-802f-8993-e2e250790f03",
    "2f8d71bd-b1e0-8077-ac98-e4a065967613",
    "2f8d71bd-b1e0-8012-9a06-c3989e291e8f",
    "2f8d71bd-b1e0-802a-823d-c46457cf02e7",
    "318d71bd-b1e0-808c-9cdb-c90746904fff",
    "327d71bd-b1e0-8003-8adc-e7baddbfd612",
    "2f8d71bd-b1e0-8093-b0fe-f0cee0186d13",
    "2f8d71bd-b1e0-8039-b05f-fd76f3a18498",
    "2f8d71bd-b1e0-800f-b500-ca0015fe6b88",
  ]);
  const testsIdx = afterResearchAll.findIndex((b: any) => testsBlockIds.has(b.id));
  const hasTestsSection = testsIdx >= 0;
  const afterResearch = hasTestsSection ? afterResearchAll.slice(0, testsIdx) : afterResearchAll;
  const testsBlocks = hasTestsSection
    ? afterResearchAll.slice(testsIdx).filter((b: any) => testsBlockIds.has(b.id))
    : [];
  const afterTests = hasTestsSection
    ? afterResearchAll.slice(testsIdx).filter((b: any) => !testsBlockIds.has(b.id))
    : [];


  const onOpenPage = isRootPage ? (id: string) => navigate(`/page/${id}`) : setOpenSubpage;

  const isMuseum = pageId === MUSEUM_PAGE_ID;
  const isAviasales = pageId === AVIASEL_PAGE_ID;
  const hasCover = isMuseum || isAviasales;
  const coverAsset = isMuseum ? museumCover : aviasalesCover;

  const museumIntroIds = new Set(MUSEUM_INTRO_BLOCK_IDS);
  const museumResearchIds = new Set(MUSEUM_RESEARCH_IDS);
  const museumDbIdx = isMuseum
    ? filteredBlocks.findIndex((b: any) => b.id === MUSEUM_DB_BLOCK_ID)
    : -1;
  const museumHead = (museumDbIdx >= 0 ? filteredBlocks.slice(0, museumDbIdx) : []).filter(
    (b: any) => !museumIntroIds.has(b.id)
  );
  const museumBefore = museumHead.filter(
    (b: any) =>
      !museumResearchIds.has(b.id) &&
      !(
        b.type === "paragraph" &&
        (!b.paragraph?.rich_text ||
          b.paragraph.rich_text.length === 0 ||
          b.paragraph.rich_text.every((t: any) => !t.plain_text || t.plain_text.trim() === ""))
      )
  );
  const museumResearchBlocks = museumHead.filter((b: any) => museumResearchIds.has(b.id));
  const museumAfter = museumDbIdx >= 0 ? filteredBlocks.slice(museumDbIdx + 1) : [];

  return (
    <div className={`notion-page${isMuseum ? " notion-page--museum" : ""}${isMuseum && lang === "en" ? " notion-page--museum-en" : ""}`}>
      {hasCover ? (
        <div className="notion-page-cover">
          <img
            src={coverAsset.url}
            alt=""
            className="notion-page-cover__img"
          />
          <Link to={backTo} className="notion-back-link notion-page-cover__back">
            {t("← Назад")}
          </Link>
        </div>
      ) : (
        <Link to={backTo} className="notion-back-link">{t("← Назад")}</Link>
      )}

      {isRootPage && (
        <div className="notion-profile-photo">
          <img src={profilePhoto} alt={currentPage.title || ''} className="notion-profile-img" />
        </div>
      )}
      <h1 className="notion-page-title">{t(currentPage.title || "")}</h1>
      <div className={isRootPage ? "notion-intro-text" : ""}>
        {isMuseum && museumDbIdx >= 0 ? (
          <>
            <MuseumIntroCards />
            <div className="museum-intro-slider">
              <BeforeAfterSlider
                beforeSrc={lang === "en" ? museumBeforeEnImg.url : museumBeforeImg.url}
                afterSrc={lang === "en" ? museumAfterEnImg.url : museumAfterImg.url}
                alt={t("Сравнение интерфейса до и после редизайна")}
              />
            </div>
            <h2 className="museum-section-title museum-research-heading">
              {t("0. Предпроектное исследование: интервью и бенчмаркинг")}
            </h2>
            <NotionRenderer blocks={museumBefore} pages={pagesMap} onOpenPage={onOpenPage} />
            <MuseumResearch
              blocks={museumResearchBlocks}
              pages={pagesMap}
              onOpenPage={onOpenPage}
            />

            <MuseumScenarios pages={pagesMap} onOpenPage={onOpenPage} />
            <NotionRenderer blocks={museumAfter} pages={pagesMap} onOpenPage={onOpenPage} />
          </>
        ) : (
          <>
            <NotionRenderer
              blocks={hasProblem ? headBlocks : beforeAbout}
              pages={pagesMap}
              onOpenPage={onOpenPage}
            />
            {hasProblem && (
              <>
                <ProblemIntro blocks={problemBlocks} pages={pagesMap} onOpenPage={onOpenPage} />
                <NotionRenderer blocks={afterProblem} pages={pagesMap} onOpenPage={onOpenPage} />
              </>
            )}
            {hasAbout && (
              <>
                <AboutProject blocks={aboutBlocks} pages={pagesMap} onOpenPage={onOpenPage} />
                {hasProblem && <MetricsSection />}
                <h2 className="notion-h1 process-heading">
                  {t("О процессе работы над проектом подробно")}
                </h2>
                <NotionRenderer blocks={afterAbout} pages={pagesMap} onOpenPage={onOpenPage} />
              </>
            )}
            {hasResearchCards && (
              <>
                <ResearchCards onOpenPage={onOpenPage} />
                <NotionRenderer blocks={afterResearch} pages={pagesMap} onOpenPage={onOpenPage} />
                {hasTestsSection && (
                  <>
                    <TestsSection blocks={testsBlocks} pages={pagesMap} onOpenPage={onOpenPage} />
                    <NotionRenderer blocks={afterTests} pages={pagesMap} onOpenPage={onOpenPage} />
                  </>
                )}
              </>
            )}

            {ch2Heading && (
              <>
                <NotionRenderer blocks={[ch2Heading]} pages={pagesMap} onOpenPage={onOpenPage} />
                <Chapter2Renderer blocks={ch2Blocks} pages={pagesMap} onOpenPage={onOpenPage} />
              </>
            )}
            {bonusBlocks.length > 0 && (
              <NotionRenderer blocks={bonusBlocks} pages={pagesMap} onOpenPage={onOpenPage} />
            )}
            {afterCh2.length > 0 && (
              <NotionRenderer blocks={afterCh2} pages={pagesMap} onOpenPage={onOpenPage} />
            )}
          </>
        )}
        {isMuseum && <RelatedCases items={["aviasales", "vicv"]} />}
        {isAviasales && <RelatedCases items={["vicv", "museum"]} />}
      </div>

      {openSubpage && (
        <SubpageModal 
          pageId={openSubpage} 
          pages={pagesMap} 
          onClose={() => setOpenSubpage(null)} 
        />
      )}
    </div>
  );
}

/**
 * Split blocks into: before Chapter 2, Chapter 2 content, after Chapter 2.
 * Chapter 2 starts at heading_1 containing "Глава 2" and ends at next heading_1.
 */
function splitChapter2(blocks: any[]) {
  let ch2Start = -1;
  let ch2End = -1;
  let bonusStart = -1;

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (block.type === 'heading_1') {
      const text = block.heading_1?.rich_text?.map((t: any) => t.plain_text).join('') || '';
      if (text.includes('Глава 2')) {
        ch2Start = i;
      } else if (ch2Start >= 0 && ch2End < 0) {
        ch2End = i;
      }
    }
    // Detect "Маленький бонус" heading inside Chapter 2
    if (ch2Start >= 0 && ch2End < 0 && (block.type === 'heading_2' || block.type === 'heading_3')) {
      const text = block[block.type]?.rich_text?.map((t: any) => t.plain_text).join('') || '';
      if (text.includes('Маленький бонус') || text.includes('маленький бонус')) {
        bonusStart = i;
      }
    }
  }

  if (ch2Start < 0) {
    return { beforeCh2: blocks, ch2Heading: null, ch2Blocks: [] as any[], bonusBlocks: [] as any[], afterCh2: [] as any[] };
  }

  if (ch2End < 0) ch2End = blocks.length;

  const ch2ContentEnd = bonusStart >= 0 ? bonusStart : ch2End;

  return {
    beforeCh2: blocks.slice(0, ch2Start),
    ch2Heading: blocks[ch2Start],
    ch2Blocks: blocks.slice(ch2Start + 1, ch2ContentEnd),
    bonusBlocks: bonusStart >= 0 ? blocks.slice(bonusStart, ch2End) : [],
    afterCh2: blocks.slice(ch2End),
  };
}
