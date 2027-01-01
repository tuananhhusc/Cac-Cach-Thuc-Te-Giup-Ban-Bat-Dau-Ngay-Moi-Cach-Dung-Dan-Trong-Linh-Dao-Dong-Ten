import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import type {
  BlockContent,
  Blockquote,
  Heading,
  List,
  ListItem,
  Paragraph,
  PhrasingContent,
  Root,
  Table,
} from "mdast";

export interface ReferenceItem {
  id: number;
  title: string;
  url: string;
  displayUrl: string;
  citedInBody: boolean;
  citeCount: number;
  firstCiteAnchorId?: string;
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
  romanNumeral?: string;
}

export type InlineNode =
  | { type: "text"; value: string }
  | { type: "strong"; children: InlineNode[] }
  | {
      type: "emphasis";
      children: InlineNode[];
      termStyle?: "latin" | "theological";
    }
  | { type: "citation"; id: number; anchorId: string }
  | { type: "link"; url: string; children: InlineNode[] };

export interface OrderedStepItem {
  number: number;
  beforeMaxim?: InlineNode[];
  maximCallout?: {
    quote: InlineNode[];
  };
  afterMaxim?: InlineNode[];
  inlines: InlineNode[];
}

export interface ShortPrayerItem {
  title: string;
  descriptionBefore: InlineNode[];
  prayerQuote?: string;
  trailingInlines: InlineNode[];
}

export type EssayBlock =
  | { type: "intro-paragraph"; index: number; inlines: InlineNode[] }
  | {
      type: "heading";
      level: 2 | 3;
      id: string;
      text: string;
      romanNumeral?: string;
    }
  | { type: "paragraph"; inlines: InlineNode[] }
  | {
      type: "paragraph-with-scripture";
      beforeInlines: InlineNode[];
      scriptureQuote: string;
      scriptureCitation: string;
      scriptureRef?: { id: number; anchorId: string };
      afterInlines: InlineNode[];
    }
  | { type: "ordered-steps"; items: OrderedStepItem[] }
  | { type: "short-prayers"; items: ShortPrayerItem[] }
  | {
      type: "liturgical-callout";
      variant: "suscipe" | "maxim" | "scripture";
      label: string;
      sourceNote: string;
      inlines: InlineNode[];
      copyText?: string;
    }
  | { type: "interactive-spectrum" }
  | { type: "interactive-flow" }
  | {
      type: "table";
      caption: string;
      headers: InlineNode[][];
      rows: InlineNode[][][];
    }
  | { type: "unordered-list"; items: InlineNode[][] };

export interface ParsedEssay {
  title: string;
  wordCount: number;
  readingTimeMinutes: number;
  sectionCount: number;
  blocks: EssayBlock[];
  toc: TocItem[];
  references: ReferenceItem[];
  referencesById: Record<number, ReferenceItem>;
}

const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

const LATIN_TERMS_REGEX =
  /^(Suscipe|suscipere|id quod volo|Ad Majorem Dei Gloriam)$/i;

const THEOLOGICAL_TERMS_REGEX =
  /^(Linh Thao|Chú giải 18|Chú giải 19|Phụ chú thứ mười|Chiêm Niệm Để Đạt Tình Yêu)$/i;

function slugifyVietnamese(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function unescapeMarkdownDisplay(text: string): string {
  return text.replace(/\\([\\`*_{}[\]()#+\-.!:&])/g, "$1");
}

function cleanPlainText(nodes: InlineNode[]): string {
  return nodes
    .map((node) => {
      if (node.type === "text") return node.value;
      if (node.type === "citation") return "";
      if (
        node.type === "strong" ||
        node.type === "emphasis" ||
        node.type === "link"
      ) {
        return cleanPlainText(node.children);
      }
      return "";
    })
    .join("");
}

function extractHeadingText(node: Heading): string {
  const extractPhrasing = (children: PhrasingContent[]): string =>
    children
      .map((child) => {
        if (child.type === "text") return child.value;
        if ("children" in child && Array.isArray(child.children)) {
          return extractPhrasing(child.children as PhrasingContent[]);
        }
        return "";
      })
      .join("");
  return extractPhrasing(node.children).trim();
}

function parseReferencesSection(refMarkdown: string): ReferenceItem[] {
  const lines = refMarkdown.split(/\r?\n/);
  const items: ReferenceItem[] = [];

  for (const rawLine of lines) {
    const cleaned = rawLine.replace(/^\s*>\s*/, "").trim();
    if (!cleaned) continue;

    const match = cleaned.match(/^(\d+)\.\s+(.+)$/);
    if (!match) continue;

    const id = Number.parseInt(match[1], 10);
    const rest = match[2].trim();

    // Parse pattern: Title, [displayUrl](url)
    const linkMatch = rest.match(/^(.*?)(?:,\s*|\s+)\[([^\]]+)\]\(([^)]+)\)\s*$/);
    if (linkMatch) {
      const title = unescapeMarkdownDisplay(linkMatch[1].trim()).replace(
        /,\s*$/,
        ""
      );
      const url = linkMatch[3].trim();
      const displayUrl = unescapeMarkdownDisplay(linkMatch[2].trim());
      items.push({
        id,
        title,
        url,
        displayUrl,
        citedInBody: false,
        citeCount: 0,
      });
    } else {
      items.push({
        id,
        title: unescapeMarkdownDisplay(rest),
        url: "",
        displayUrl: "",
        citedInBody: false,
        citeCount: 0,
      });
    }
  }

  return items;
}

/**
 * Normalize Google Docs Markdown export so trailing double-space soft breaks (`  \n`)
 * between distinct prose paragraphs become true Markdown paragraph breaks (`\n\n`),
 * without touching blockquotes, bullet lists, or GFM tables.
 */
function preprocessGoogleDocsBody(
  rawBody: string,
  validRefIds: Set<number>
): string {
  // Remove embedded base64 reference definitions [image1]: <data:...>
  const withoutBase64 = rawBody.replace(
    /^\[image\d+\]:\s*<data:[^>]+>\s*$/gm,
    ""
  );

  // Replace image placeholders with dedicated marker tokens
  const withMarkers = withoutBase64
    .replace(/!\[\]\[image1\]/g, "\n\n@@INTERACTIVE_SPECTRUM@@\n\n")
    .replace(/!\[\]\[image2\]/g, "\n\n@@INTERACTIVE_FLOW@@\n\n");

  // Pre-tag inline citations before CommonMark parsing so patterns like `*"..."*1.`
  // get clean whitespace after closing `*` and CommonMark never renders literal asterisks.
  const withCitationTags = withMarkers.replace(
    /(?<=[\p{L})*"”])(\d{1,2})(?=[.,;:]|\s*\||(?:\r?\n|$))/gu,
    (fullMatch, numStr: string) => {
      const id = Number.parseInt(numStr, 10);
      if (!validRefIds.has(id)) {
        return fullMatch;
      }
      return ` @@CITE:${id}@@`;
    }
  );

  const lines = withCitationTags.split(/\r?\n/);
  const output: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    const isTableLine = trimmed.startsWith("|");
    const isQuoteLine = trimmed.startsWith(">");
    const isListLine = /^(\*|-|\d+\.)\s+/.test(trimmed);
    const isHeadingLine = /^#{1,6}\s/.test(trimmed);

    if (
      !isTableLine &&
      !isQuoteLine &&
      !isListLine &&
      !isHeadingLine &&
      /  $/.test(line) &&
      i + 1 < lines.length &&
      lines[i + 1].trim().length > 0 &&
      !lines[i + 1].trim().startsWith("|") &&
      !lines[i + 1].trim().startsWith(">") &&
      !/^(\*|-|\d+\.)\s+/.test(lines[i + 1].trim())
    ) {
      output.push(line.replace(/  $/, ""));
      output.push("");
    } else {
      output.push(line);
    }
  }

  return output.join("\n");
}

function buildCitationConverter(refMap: Map<number, ReferenceItem>) {
  const occurrenceCounters = new Map<number, number>();

  const registerCitation = (id: number): { id: number; anchorId: string } => {
    const nextCount = (occurrenceCounters.get(id) ?? 0) + 1;
    occurrenceCounters.set(id, nextCount);

    const anchorId = `cite-${id}-${nextCount}`;
    const ref = refMap.get(id);
    if (ref) {
      ref.citedInBody = true;
      ref.citeCount = nextCount;
      if (!ref.firstCiteAnchorId) {
        ref.firstCiteAnchorId = anchorId;
      }
    }
    return { id, anchorId };
  };

  const splitTextWithCitations = (text: string): InlineNode[] => {
    const result: InlineNode[] = [];
    const rx = / ?@@CITE:(\d{1,2})@@/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = rx.exec(text)) !== null) {
      const num = Number.parseInt(match[1], 10);
      if (!refMap.has(num)) {
        continue;
      }
      if (match.index > lastIndex) {
        result.push({
          type: "text",
          value: text.slice(lastIndex, match.index),
        });
      }
      const reg = registerCitation(num);
      result.push({ type: "citation", id: reg.id, anchorId: reg.anchorId });
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      result.push({ type: "text", value: text.slice(lastIndex) });
    }

    return result;
  };

  const convertPhrasing = (nodes: PhrasingContent[]): InlineNode[] => {
    const out: InlineNode[] = [];

    for (const node of nodes) {
      if (node.type === "text") {
        out.push(...splitTextWithCitations(node.value));
      } else if (node.type === "strong") {
        const children = convertPhrasing(node.children);
        out.push({ type: "strong", children });
      } else if (node.type === "emphasis") {
        const children = convertPhrasing(node.children);
        const plain = cleanPlainText(children).trim();
        let termStyle: "latin" | "theological" | undefined;
        if (LATIN_TERMS_REGEX.test(plain)) {
          termStyle = "latin";
        } else if (THEOLOGICAL_TERMS_REGEX.test(plain)) {
          termStyle = "theological";
        }
        out.push({ type: "emphasis", children, termStyle });
      } else if (node.type === "link") {
        out.push({
          type: "link",
          url: node.url,
          children: convertPhrasing(node.children),
        });
      } else if (node.type === "break") {
        out.push({ type: "text", value: " " });
      }
    }

    return out;
  };

  return { convertPhrasing };
}

function splitInlineNodesByPhrase(
  nodes: InlineNode[],
  predicate: (node: InlineNode) => boolean
): { before: InlineNode[]; matched?: InlineNode; after: InlineNode[] } {
  const idx = nodes.findIndex(predicate);
  if (idx === -1) {
    return { before: nodes, after: [] };
  }
  return {
    before: nodes.slice(0, idx),
    matched: nodes[idx],
    after: nodes.slice(idx + 1),
  };
}

function buildShortPrayerItem(inlines: InlineNode[]): ShortPrayerItem {
  // Each item starts with **Title:** ... or Title: ... *"Prayer quote"*[ref].
  let title = "";
  let rest = inlines;

  if (rest[0]?.type === "strong") {
    title = cleanPlainText(rest[0].children).replace(/:\s*$/, "").trim();
    rest = rest.slice(1);
  } else if (rest[0]?.type === "text") {
    const colonMatch = rest[0].value.match(/^([^:]{3,90}):\s*(.*)$/);
    if (colonMatch) {
      title = colonMatch[1].trim();
      const remainder = colonMatch[2];
      rest =
        remainder.length > 0
          ? [{ type: "text", value: remainder }, ...rest.slice(1)]
          : rest.slice(1);
    }
  }

  // Find quoted prayer emphasis if present
  const prayerIdx = rest.findIndex((n) => {
    if (n.type !== "emphasis") return false;
    const t = cleanPlainText(n.children).trim();
    return t.startsWith('"') || t.startsWith("“");
  });

  if (prayerIdx !== -1) {
    const before = rest.slice(0, prayerIdx);
    const prayerNode = rest[prayerIdx];
    const after = rest.slice(prayerIdx + 1);
    const rawQuote =
      prayerNode.type === "emphasis"
        ? cleanPlainText(prayerNode.children).trim()
        : "";
    const cleanQuote = rawQuote.replace(/^["“]|["”]$/g, "").trim();

    return {
      title,
      descriptionBefore: before,
      prayerQuote: cleanQuote,
      trailingInlines: after,
    };
  }

  return {
    title,
    descriptionBefore: rest,
    trailingInlines: [],
  };
}

function convertOrderedStepsBlockquote(
  blockquote: Blockquote,
  convertPhrasing: (nodes: PhrasingContent[]) => InlineNode[]
): EssayBlock | null {
  const firstChild = blockquote.children[0];
  if (
    blockquote.children.length === 1 &&
    firstChild.type === "list" &&
    firstChild.ordered
  ) {
    const items: OrderedStepItem[] = firstChild.children.map(
      (listItem: ListItem, idx: number) => {
        const para = listItem.children.find(
          (c): c is Paragraph => c.type === "paragraph"
        );
        const inlines = para ? convertPhrasing(para.children) : [];

        // Check if this step contains the evening discipline maxim
        const maximMatch = splitInlineNodesByPhrase(inlines, (node) => {
          if (node.type !== "emphasis") return false;
          return cleanPlainText(node.children).includes(
            "Quyết định thức khuya là quyết định không cầu nguyện vào buổi sáng"
          );
        });

        if (maximMatch.matched) {
          // Include the immediate citation node right after the maxim inside the callout
          let afterMaxim = maximMatch.after;
          const maximQuoteNodes: InlineNode[] = [maximMatch.matched];

          if (afterMaxim[0]?.type === "citation") {
            maximQuoteNodes.push(afterMaxim[0]);
            afterMaxim = afterMaxim.slice(1);
          }
          // Strip leading period/whitespace from afterMaxim if it belonged to the maxim sentence
          if (afterMaxim[0]?.type === "text") {
            const stripped = afterMaxim[0].value.replace(/^\.\s*/, "");
            if (stripped.length === 0) {
              afterMaxim = afterMaxim.slice(1);
            } else {
              afterMaxim = [
                { type: "text", value: stripped },
                ...afterMaxim.slice(1),
              ];
            }
          }

          return {
            number: (firstChild.start ?? 1) + idx,
            beforeMaxim: maximMatch.before,
            maximCallout: {
              quote: maximQuoteNodes,
            },
            afterMaxim,
            inlines,
          };
        }

        return {
          number: (firstChild.start ?? 1) + idx,
          inlines,
        };
      }
    );

    return { type: "ordered-steps", items };
  }
  return null;
}

function parseEssayFromDisk(): ParsedEssay {
  const filePath = path.join(
    process.cwd(),
    "content",
    "bao-cao-linh-dao-dong-ten.md"
  );
  const raw = fs.readFileSync(filePath, "utf8");

  const refHeaderMatch = raw.match(
    /^####\s+(?:\*\*)?Nguồn trích dẫn(?:\*\*)?\s*$/m
  );
  const splitIdx = refHeaderMatch?.index ?? -1;
  const rawBody = splitIdx !== -1 ? raw.slice(0, splitIdx) : raw;
  const rawRefsSection =
    splitIdx !== -1 && refHeaderMatch
      ? raw.slice(splitIdx + refHeaderMatch[0].length)
      : "";

  // Strip base64 lines from refs section too
  const cleanRefsSection = rawRefsSection.replace(
    /^\[image\d+\]:\s*<data:[^>]+>\s*$/gm,
    ""
  );

  const references = parseReferencesSection(cleanRefsSection);
  const refMap = new Map<number, ReferenceItem>();
  for (const ref of references) {
    refMap.set(ref.id, ref);
  }

  // Compute accurate body word count (excluding image markers & base64)
  const wordCountSource = rawBody
    .replace(/^\[image\d+\]:\s*<data:[^>]+>\s*$/gm, "")
    .replace(/!\[\]\[image\d+\]/g, "");
  const wordCount = wordCountSource
    .split(/\s+/)
    .filter((token) => token.trim().length > 0).length;
  const readingTimeMinutes = Math.max(1, Math.round(wordCount / 210));

  const validRefIds = new Set<number>(references.map((r) => r.id));
  const processedBody = preprocessGoogleDocsBody(rawBody, validRefIds);
  const ast = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .parse(processedBody) as Root;

  const { convertPhrasing } = buildCitationConverter(refMap);

  let title =
    "Các Cách Thực Tế Giúp Bạn Bắt Đầu Ngày Mới Cách Đúng Đắn Trong Linh Đạo Dòng Tên";
  const blocks: EssayBlock[] = [];
  const toc: TocItem[] = [];
  let seenFirstH2 = false;
  let introIndex = 0;
  let h2Count = 0;
  let tableIndex = 0;

  const tableCaptions = [
    "Bảng 1. Đối chiếu bốn Phụ chú chuyển giao từ đêm sang sáng trong sách Linh Thao [73 đến 76]",
    "Bảng 2. So sánh bốn công cụ số tiêu biểu của Dòng Tên cho giờ cầu nguyện buổi sáng",
  ];

  for (const node of ast.children as BlockContent[]) {
    if (node.type === "heading") {
      const headingText = extractHeadingText(node);
      if (node.depth === 1) {
        title = headingText;
        continue;
      }

      if (node.depth === 2 || node.depth === 3) {
        if (node.depth === 2) {
          seenFirstH2 = true;
          h2Count += 1;
        }
        const id = slugifyVietnamese(headingText);
        const romanNumeral =
          node.depth === 2 ? ROMAN_NUMERALS[h2Count - 1] : undefined;

        toc.push({
          id,
          text: headingText,
          level: node.depth,
          romanNumeral,
        });

        blocks.push({
          type: "heading",
          level: node.depth,
          id,
          text: headingText,
          romanNumeral,
        });
      }
      continue;
    }

    if (node.type === "paragraph") {
      const rawText = node.children
        .map((c) => (c.type === "text" ? c.value : ""))
        .join("")
        .trim();

      if (rawText === "@@INTERACTIVE_SPECTRUM@@") {
        blocks.push({ type: "interactive-spectrum" });
        continue;
      }
      if (rawText === "@@INTERACTIVE_FLOW@@") {
        blocks.push({ type: "interactive-flow" });
        continue;
      }

      const inlines = convertPhrasing(node.children);
      const plain = cleanPlainText(inlines).trim();

      // Detect Suscipe prayer paragraph (verbatim)
      if (plain.includes("Lạy Chúa, xin nhận lấy trọn cả tự do")) {
        const cleanCopy = plain
          .replace(/^["“]/, "")
          .replace(/["”]\.?$/, "")
          .trim();
        blocks.push({
          type: "liturgical-callout",
          variant: "suscipe",
          label: "Kinh Dâng Hiến · Suscipe",
          sourceNote: "Thánh Inhaxiô Loyola · Sách Linh Thao [234]",
          inlines,
          copyText: `${cleanCopy} (Kinh Dâng Hiến Suscipe, Linh Thao [234])`,
        });
        continue;
      }

      // Detect closing paragraph containing Scripture Ac 3, 22 và 23
      if (plain.includes("Lượng từ bi Đức Chúa đâu đã cạn")) {
        const scriptureIdx = inlines.findIndex(
          (item) =>
            item.type === "emphasis" &&
            cleanPlainText(item.children).includes(
              "Lượng từ bi Đức Chúa đâu đã cạn"
            )
        );

        if (scriptureIdx !== -1) {
          const beforeInlines = inlines.slice(0, scriptureIdx);
          const scriptureNode = inlines[scriptureIdx];
          let rest = inlines.slice(scriptureIdx + 1);

          const rawQuote =
            scriptureNode.type === "emphasis"
              ? cleanPlainText(scriptureNode.children).trim()
              : "";
          const scriptureQuote = rawQuote.replace(/^["“]|["”]$/g, "").trim();

          let scriptureCitation = "Ac 3, 22 và 23";
          let scriptureRef: { id: number; anchorId: string } | undefined;

          if (rest[0]?.type === "text") {
            const citMatch = rest[0].value.match(/^\s*\(([^)]+)\)/);
            if (citMatch) {
              scriptureCitation = citMatch[1].trim();
              const remaining = rest[0].value.slice(citMatch[0].length);
              if (remaining.length > 0) {
                rest = [{ type: "text", value: remaining }, ...rest.slice(1)];
              } else {
                rest = rest.slice(1);
              }
            }
          }

          if (rest[0]?.type === "citation") {
            scriptureRef = { id: rest[0].id, anchorId: rest[0].anchorId };
            rest = rest.slice(1);
          }

          if (rest[0]?.type === "text") {
            const trimmedRest = rest[0].value.replace(/^\.\s*/, "");
            if (trimmedRest.length > 0) {
              rest = [{ type: "text", value: trimmedRest }, ...rest.slice(1)];
            } else {
              rest = rest.slice(1);
            }
          }

          blocks.push({
            type: "paragraph-with-scripture",
            beforeInlines,
            scriptureQuote,
            scriptureCitation,
            scriptureRef,
            afterInlines: rest,
          });
          continue;
        }
      }

      if (!seenFirstH2) {
        blocks.push({
          type: "intro-paragraph",
          index: introIndex,
          inlines,
        });
        introIndex += 1;
      } else {
        blocks.push({ type: "paragraph", inlines });
      }
      continue;
    }

    if (node.type === "blockquote") {
      const converted = convertOrderedStepsBlockquote(node, convertPhrasing);
      if (converted) {
        blocks.push(converted);
      }
      continue;
    }

    if (node.type === "list") {
      const list = node as List;
      const itemsInlines = list.children.map((li) => {
        const para = li.children.find(
          (c): c is Paragraph => c.type === "paragraph"
        );
        return para ? convertPhrasing(para.children) : [];
      });

      const joinedText = itemsInlines.map(cleanPlainText).join(" ");
      if (joinedText.includes("Cử chỉ mở rộng lòng đón nhận")) {
        blocks.push({
          type: "short-prayers",
          items: itemsInlines.map(buildShortPrayerItem),
        });
      } else {
        blocks.push({
          type: "unordered-list",
          items: itemsInlines,
        });
      }
      continue;
    }

    if (node.type === "table") {
      const tbl = node as Table;
      const [headerRow, ...bodyRows] = tbl.children;
      const headers = headerRow
        ? headerRow.children.map((cell) => convertPhrasing(cell.children))
        : [];
      const rows = bodyRows.map((row) =>
        row.children.map((cell) => convertPhrasing(cell.children))
      );
      const caption =
        tableCaptions[tableIndex] ?? `Bảng ${tableIndex + 1}. Tổng hợp đối chiếu`;
      tableIndex += 1;

      blocks.push({
        type: "table",
        caption,
        headers,
        rows,
      });
    }
  }

  // Add Bibliography to TOC so readers can jump straight to references
  toc.push({
    id: "nguon-trich-dan",
    text: "Nguồn trích dẫn",
    level: 2,
  });

  const referencesById: Record<number, ReferenceItem> = {};
  for (const ref of references) {
    referencesById[ref.id] = ref;
  }

  return {
    title,
    wordCount,
    readingTimeMinutes,
    sectionCount: h2Count,
    blocks,
    toc,
    references,
    referencesById,
  };
}

export const getParsedEssay = cache(parseEssayFromDisk);
