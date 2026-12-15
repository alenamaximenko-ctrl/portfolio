import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import RelatedCases from "@/components/RelatedCases";
import { ozonSections, type OzonNode } from "@/data/ozonCase";
import { useLang } from "@/i18n/lang";
import { ozonSectionsEn, ozonRelatedCopy } from "@/i18n/ozon";
import "./OzonCase.css";

function LoopVideo({ node }: { node: OzonNode }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    el.setAttribute("muted", "");
    const tryPlay = () => { if (el.paused) el.play().catch(() => {}); };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) tryPlay(); }, { threshold: 0.1 });
    io.observe(el);
    el.addEventListener("canplay", tryPlay);
    el.load();
    return () => { io.disconnect(); el.removeEventListener("canplay", tryPlay); };
  }, [node.src]);
  return <figure className="ozon-image"><video ref={ref} className="ozon-image__video" autoPlay loop muted playsInline preload="auto" poster={node.poster} aria-label={node.description}><source src={node.src} type="video/mp4" />{node.webmSrc && <source src={node.webmSrc} type="video/webm" />}</video></figure>;
}

function RichText({ text }: { text: string }) {
  return <>{text.split(/(\*\*.*?\*\*)/g).map((part, i) => part.startsWith("**")
    ? <strong key={i}>{part.slice(2, -2)}</strong> : part)}</>;
}

function CaseNode({ node }: { node: OzonNode }) {
  const { lang } = useLang();
  const en = lang === "en";
  const text = node.text ?? "";
  switch (node.kind) {
    case "h1": return <h1 className="ozon-case__text">{text}</h1>;
    case "h2": return <h2 className="ozon-case__text">{text}</h2>;
    case "h3": return <h3 className="ozon-case__text">{text}</h3>;
    case "tags": return (
      <div className="ozon-case__tags-row">
        <div className="ozon-case__tags">{node.items?.map((t) => <span key={t} className="ozon-case__tag">{t}</span>)}</div>
        {node.achievement && <span className="ozon-case__achievement">{node.achievement}</span>}
      </div>
    );
    case "label": return <p className="ozon-case__label ozon-case__text"><span>{text}</span></p>;
    case "kicker": return <p className="ozon-case__kicker ozon-case__text">{text}</p>;
    case "lead": return <p className="ozon-case__lead ozon-case__text">{text}</p>;
    case "statement": return <p className="ozon-case__statement ozon-case__text">{text}</p>;
    case "facts": return <div className="ozon-case__facts ozon-case__text">{node.paragraphs?.map((p) => <p key={p}><RichText text={p} /></p>)}</div>;
    case "testing": return <aside className="ozon-case__testing ozon-case__text"><strong>{node.title}</strong>{node.paragraphs?.map((p) => <p key={p}><RichText text={p} /></p>)}</aside>;
    case "image": return <ImagePlaceholder id={node.id ?? ""} description={node.description ?? ""} caption={node.caption} src={node.src} />;
    case "video": return <figure className="ozon-image"><video className="ozon-image__video" autoPlay loop muted playsInline preload="metadata" poster={node.poster} aria-label={node.description} onCanPlay={(e) => { const el = e.currentTarget; if (el.paused) el.play().catch(() => {}); }}><source src={node.src} type="video/mp4" />{node.webmSrc && <source src={node.webmSrc} type="video/webm" />}</video></figure>;
    case "comparison": return <Tabs defaultValue="solution" className="ozon-case__comparison">
      <TabsList className="ozon-case__comparison-tabs" aria-label={en ? "Ozon Seller interface" : "Интерфейс Ozon Seller"}>
        <TabsTrigger value="current">{en ? "Current interface" : "Текущий интерфейс"}</TabsTrigger>
        <TabsTrigger value="solution">{en ? "My solution" : "Моё решение"}</TabsTrigger>
      </TabsList>
      <TabsContent value="current">
        <p className="ozon-case__disclaimer ozon-case__text">{text}</p>
        <ImagePlaceholder id="CURRENT" description={en ? "Another analytics section in Ozon Seller, used to study the existing interface." : "Другой раздел аналитики Ozon Seller, использованный для исследования существующего интерфейса"} src={node.currentSrc} />
      </TabsContent>
      <TabsContent value="solution">
        <ImagePlaceholder id={node.id ?? ""} description={node.description ?? ""} caption={node.caption} src={node.src} />
      </TabsContent>
    </Tabs>;
    case "metrics": return <div className="ozon-case__metrics">{node.cards?.map((card) => <div key={card.title} className="ozon-case__metric">
      <div className="ozon-case__metric-label">{card.metrics.split(" · ").map((metric) => <span key={metric} className="ozon-case__tag">{metric}</span>)}</div>
      <h3>{card.title}</h3>
      <p>{card.text}</p>
    </div>)}</div>;
    case "callout": {
      const Icon = node.icon === "Search" ? Search : node.icon === "Lightbulb" ? Lightbulb : node.icon === "ArrowRight" ? ArrowRight : null;
      return <aside className={`ozon-case__callout ozon-case__callout--${node.icon?.toLowerCase() ?? "final"}`}>
        <div className="ozon-case__callout-heading">{Icon && <Icon aria-hidden="true" />}<strong>{node.title}</strong></div>
        {node.paragraphs?.map((p) => <p key={p}>{p}</p>)}
      </aside>;
    }
    case "scenario": return <ol className="ozon-case__scenario">{node.steps?.map((step, i) => <li key={step}><span className="ozon-case__tag">{step}</span>{i < (node.steps?.length ?? 0) - 1 && <ArrowRight aria-hidden="true" />}</li>)}</ol>;
    default: return <p className="ozon-case__text">{text}</p>;
  }
}

export default function OzonCase() {
  const { lang } = useLang();
  const en = lang === "en";
  const sections = en ? ozonSectionsEn : ozonSections;
  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = en ? "Ozon Seller — Alena Maximenko" : "Ozon Seller — Алёна Максименко";
    return () => { document.title = previousTitle; };
  }, [en]);

  return (
    <main className="ozon-case" lang={lang}>
      <nav className="ozon-case__nav" aria-label={en ? "Case navigation" : "Навигация кейса"}>
        <Button asChild variant="link" className="ozon-case__back"><Link to="/#section-cases"><ArrowLeft aria-hidden="true" />{en ? "Back to projects" : "К кейсам"}</Link></Button>
      </nav>
      <article>
        {sections.map((nodes, i) => {
          const content = nodes.map((node, j) => <CaseNode node={node} key={j} />);
          return i === 0
            ? <header className="ozon-case__section" key={i}>{content}</header>
            : <section className="ozon-case__section" key={i}>{content}</section>;
        })}
      </article>
      <RelatedCases items={["vicv", "self-employed"]} copy={en ? ozonRelatedCopy : undefined} />
    </main>
  );
}