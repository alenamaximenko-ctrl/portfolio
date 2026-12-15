import NotionRenderer from "@/components/NotionRenderer";

interface Chapter2RendererProps {
  blocks: any[];
  pages: Record<string, { title: string; blocks: any[]; icon?: any }>;
  onOpenPage?: (pageId: string) => void;
}

/**
 * Custom layout renderer for Chapter 2 of the Aviasales case study.
 * Renders sections with 1/3 text (left) + 2/3 image (right) layout.
 * Sections are split by headings, subsections by callout blocks.
 */
export default function Chapter2Renderer({ blocks, pages, onOpenPage }: Chapter2RendererProps) {
  const sections = splitIntoSections(blocks);

  return (
    <div className="ch2-container">
      {sections.map((section, si) => (
        <div key={si} className="ch2-section">
          {/* Intro blocks (before first callout, non-image, e.g. figma link) */}
          {section.introBlocks.length > 0 && (
            <NotionRenderer blocks={section.introBlocks} pages={pages} onOpenPage={onOpenPage} />
          )}
          {/* Subsections with two-column layout */}
          {section.subsections.map((sub, ssi) => (
            <div key={ssi} className="ch2-row">
              <div className="ch2-text">
                {/* Heading inside text column for first subsection */}
                {ssi === 0 && section.heading && (
                  <NotionRenderer blocks={[section.heading]} pages={pages} onOpenPage={onOpenPage} />
                )}
                <NotionRenderer blocks={sub.textBlocks} pages={pages} onOpenPage={onOpenPage} />
              </div>
              <div className="ch2-images">
                {sub.imageBlocks.map((imgBlock: any) => (
                  <NotionRenderer key={imgBlock.id} blocks={[imgBlock]} pages={pages} onOpenPage={onOpenPage} />
                ))}
              </div>
            </div>
          ))}
          {/* If no subsections but has heading, render heading in text-width */}
          {section.subsections.length === 0 && section.heading && (
            <NotionRenderer blocks={[section.heading]} pages={pages} onOpenPage={onOpenPage} />
          )}
          {/* Trailing blocks */}
          {section.trailingBlocks.length > 0 && (
            <NotionRenderer blocks={section.trailingBlocks} pages={pages} onOpenPage={onOpenPage} />
          )}
        </div>
      ))}
    </div>
  );
}

interface Section {
  heading: any | null;
  introBlocks: any[];
  subsections: { textBlocks: any[]; imageBlocks: any[] }[];
  trailingBlocks: any[];
}

function isEmptyParagraph(block: any): boolean {
  return block.type === 'paragraph' && 
    (!block.paragraph?.rich_text || block.paragraph.rich_text.length === 0) &&
    !block.children;
}

function splitIntoSections(blocks: any[]): Section[] {
  const sections: Section[] = [];
  let current: Section | null = null;

  for (const block of blocks) {
    const isHeading = block.type === 'heading_1' || block.type === 'heading_2' || block.type === 'heading_3';

    if (isHeading) {
      if (current) sections.push(current);
      current = { heading: block, introBlocks: [], subsections: [], trailingBlocks: [] };
    } else {
      if (!current) {
        // Blocks before any heading (e.g. intro paragraph)
        current = { heading: null, introBlocks: [], subsections: [], trailingBlocks: [] };
      }

      // Check if this section has any images (to decide if we use two-column layout)
      if (block.type === 'image' || block.type === 'callout') {
        // Process as part of subsections
        addBlockToSection(current, block);
      } else {
        addBlockToSection(current, block);
      }
    }
  }

  if (current) sections.push(current);

  // Post-process: finalize subsections
  return sections.map(finalizeSection);
}

function addBlockToSection(section: Section, block: any) {
  // Just accumulate blocks; we'll split into subsections in finalize
  section.trailingBlocks.push(block);
}

function finalizeSection(section: Section): Section {
  const blocks = section.trailingBlocks;
  
  // Check if section has any images
  const hasImages = blocks.some(b => b.type === 'image');
  
  if (!hasImages) {
    // No images — render all as intro/trailing blocks normally
    return { ...section, introBlocks: [...section.introBlocks, ...blocks], subsections: [], trailingBlocks: [] };
  }

  // Split into subsections by callout blocks
  const subsections: { textBlocks: any[]; imageBlocks: any[] }[] = [];
  let currentSub: { textBlocks: any[]; imageBlocks: any[] } | null = null;
  const introBlocks: any[] = [...section.introBlocks];

  for (const block of blocks) {
    if (block.type === 'callout' && currentSub !== null) {
      // New callout = new subsection (only if we already have a subsection)
      subsections.push(currentSub);
      currentSub = { textBlocks: [], imageBlocks: [] };
    }
    
    if (currentSub === null) {
      if (block.type === 'callout') {
        // First callout — start first subsection
        currentSub = { textBlocks: [], imageBlocks: [] };
      } else if (!isEmptyParagraph(block)) {
        // Pre-callout content (like figma link paragraph)
        introBlocks.push(block);
        continue;
      } else {
        continue; // skip empty paragraphs before first callout
      }
    }

    if (isEmptyParagraph(block)) continue; // skip empty paragraphs

    if (block.type === 'image') {
      currentSub.imageBlocks.push(block);
    } else {
      currentSub.textBlocks.push(block);
    }
  }

  if (currentSub) subsections.push(currentSub);

  return { ...section, introBlocks, subsections, trailingBlocks: [] };
}
