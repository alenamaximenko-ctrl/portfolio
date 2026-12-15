import { useEffect } from "react";

/** Короткие слова (предлоги, союзы, частицы), которые не должны висеть в конце строки */
const SHORT_WORDS =
  "а|и|в|к|о|с|у|я|б|ж|бы|во|вы|да|до|же|за|из|их|ко|ли|мы|на|не|ни|но|об|он|от|по|со|та|те|то|ту|ты|уж|это|для|как|над|под|при|без|про|что|или|его|ее|её|там|так|где|чем|тем|нам|вам|им|ей|ему|ним|них|там";

const RE_SHORT = new RegExp(
  `(^|[\\s(«"'\\u2014\\u2013-])(${SHORT_WORDS})\\s+`,
  "gi"
);
// Число + слово («5 лет», «22 вопроса»)
const RE_NUM = /(\d)\s+(?=[^\s])/g;
// Тире не должно начинать строку — привязываем к предыдущему слову
const RE_DASH = /\s+([\u2014\u2013])\s/g;

/** Заменяет пробелы после коротких слов на неразрывные */
export function applyNbsp(text: string): string {
  if (!text) return text;
  let out = text;
  // Прогоняем дважды: подряд идущие короткие слова («и в отпуск»)
  for (let i = 0; i < 2; i++) {
    out = out.replace(RE_SHORT, (_m, pre, word) => `${pre}${word}\u00A0`);
  }
  out = out.replace(RE_NUM, "$1\u00A0");
  out = out.replace(RE_DASH, "\u00A0$1 ");
  return out;
}

const SKIP_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "CODE",
  "PRE",
  "TEXTAREA",
  "INPUT",
  "SVG",
]);

function fixTextNodes(root: Node) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || SKIP_TAGS.has(parent.tagName)) return NodeFilter.FILTER_REJECT;
      if (!node.nodeValue || !/\s/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const nodes: Text[] = [];
  let n = walker.nextNode();
  while (n) {
    nodes.push(n as Text);
    n = walker.nextNode();
  }
  for (const node of nodes) {
    const fixed = applyNbsp(node.nodeValue || "");
    if (fixed !== node.nodeValue) node.nodeValue = fixed;
  }
}

/** Глобально следит за DOM и не даёт предлогам висеть в конце строки */
export function useNbspFix() {
  useEffect(() => {
    let raf = 0;
    const run = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => fixTextNodes(document.body));
    };
    run();
    const observer = new MutationObserver(run);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
}
