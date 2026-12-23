/**
 * Fixed-card SVG text layout helpers.
 *
 * The card itself renders every label as an SVG text node. Measurements use
 * the browser's canvas text metrics with the same font stacks used in the SVG,
 * so the export is typeset rather than baked into imagery.
 */

export const CARD_DISPLAY_FONT =
  '"Iowan Old Style", "Palatino Linotype", "Book Antiqua", Palatino, Georgia, "Songti SC", "STSong", "Noto Serif SC", "Source Han Serif SC", "SimSun", serif';
export const CARD_SANS_FONT =
  '"Avenir Next", Avenir, "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif';
export const CARD_CHINESE_FONT =
  '"Songti SC", "STSong", "Noto Serif SC", "Source Han Serif SC", "SimSun", "Iowan Old Style", serif';
export const CARD_SYMBOL_FONT =
  '"Segoe UI Symbol", "Apple Symbols", "Noto Sans Symbols", serif';

const NO_LINE_START = new Set(['，', '。', '、', '；', '：', '！', '？', '）', '》', '」', '』', '】', '〉', ',', '.', '!', '?', ';', ':']);

let context: CanvasRenderingContext2D | null = null;

function measureContext(): CanvasRenderingContext2D | null {
  if (typeof document === 'undefined') return null;
  if (!context) {
    context = document.createElement('canvas').getContext('2d');
  }
  return context;
}

const FALLBACK_WIDTH = 0.58;

function approximateWidth(text: string, fontSize: number): number {
  return Array.from(text).reduce((sum, char) => {
    if (/\s/.test(char)) return sum + fontSize * 0.28;
    if (/[\u2E80-\u9FFF\uF900-\uFAFF\u3000-\u303F]/.test(char)) {
      return sum + fontSize;
    }
    return sum + fontSize * FALLBACK_WIDTH;
  }, 0);
}

export function textWidth(text: string, font: string, fontSize: number): number {
  const ctx = measureContext();
  if (!ctx) return approximateWidth(text, fontSize);
  ctx.font = font;
  return ctx.measureText(text).width;
}

function wrapEnglish(
  text: string,
  maxWidth: number,
  font: string,
  fontSize: number,
): string[] {
  const paragraphs = text.split(/\n/);
  const lines: string[] = [];
  for (const paragraph of paragraphs) {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    let line = '';
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (textWidth(candidate, font, fontSize) <= maxWidth) {
        line = candidate;
        continue;
      }
      if (line) {
        lines.push(line);
        line = '';
      }
      if (textWidth(word, font, fontSize) <= maxWidth) {
        line = word;
        continue;
      }
      // A pathological unbroken token: split it rather than overflow the frame.
      let fragment = '';
      for (const char of Array.from(word)) {
        const next = fragment + char;
        if (textWidth(next, font, fontSize) > maxWidth && fragment) {
          lines.push(fragment);
          fragment = char;
        } else {
          fragment = next;
        }
      }
      line = fragment;
    }
    if (line || !words.length) lines.push(line);
  }
  return lines;
}

function wrapChinese(
  text: string,
  maxWidth: number,
  font: string,
  fontSize: number,
): string[] {
  const lines: string[] = [];
  let line = '';
  for (const char of Array.from(text)) {
    if (char === '\n') {
      lines.push(line);
      line = '';
      continue;
    }
    const candidate = line + char;
    if (textWidth(candidate, font, fontSize) > maxWidth && line) {
      if (NO_LINE_START.has(char)) {
        line = candidate;
      } else {
        lines.push(line);
        line = char;
      }
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export interface FittedText {
  lines: string[];
  fontSize: number;
  lineHeight: number;
  fontFamily: string;
  font: string;
  truncated: boolean;
}

export function fitCardText(options: {
  text: string;
  maxWidth: number;
  maxLines: number;
  family: string;
  weight: number;
  startSize: number;
  minSize: number;
  lineHeightRatio: number;
  language: 'en' | 'zh';
}): FittedText {
  const { text, maxWidth, maxLines, family, weight, startSize, minSize, lineHeightRatio, language } =
    options;
  let chosenSize = minSize;
  let chosenLines: string[] = [];
  let chosenFont = `${weight} ${minSize}px ${family}`;

  for (let size = startSize; size >= minSize; size -= 1) {
    const font = `${weight} ${size}px ${family}`;
    const lines =
      language === 'zh'
        ? wrapChinese(text, maxWidth, font, size)
        : wrapEnglish(text, maxWidth, font, size);
    if (lines.length <= maxLines) {
      return {
        lines,
        fontSize: size,
        lineHeight: Math.round(size * lineHeightRatio),
        fontFamily: family,
        font,
        truncated: false,
      };
    }
    chosenSize = size;
    chosenLines = lines;
    chosenFont = font;
  }

  // Last resort: keep the type readable and cut at the line limit with a
  // visible ellipsis. In practice the two-sentence card excerpts fit.
  const truncatedLines = chosenLines.slice(0, maxLines);
  while (truncatedLines.length < maxLines) truncatedLines.push('');
  const last = truncatedLines[truncatedLines.length - 1]?.replace(/[，。、；：!?.,;:]+$/, '') ?? '';
  truncatedLines[truncatedLines.length - 1] = `${last}…`;
  return {
    lines: truncatedLines,
    fontSize: chosenSize,
    lineHeight: Math.round(chosenSize * lineHeightRatio),
    fontFamily: family,
    font: chosenFont,
    truncated: true,
  };
}

export function titleSizeFor(name: string): number {
  if (name.length <= 6) return 70;
  if (name.length <= 8) return 63;
  if (name.length <= 10) return 57;
  return 52;
}

export function chineseTitleSizeFor(name: string): number {
  return Array.from(name).length > 5 ? 32 : 36;
}
