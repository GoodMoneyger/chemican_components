import type { CSSProperties } from 'react';

import type { TextLine } from './content';
import type { TextElement } from './spec-types';

export const PX_PER_MM = 96 / 25.4;

/** One line of text drawn as its own block: a statement, a heading, or a line of a field's value. */
export interface TextBlock {
  text: string;
  style: CSSProperties;
}

/**
 * The text as separate blocks, or null when it flows as one text. In columns, each line (e.g. one statement)
 * stays whole in one column, except a list run on in one paragraph, which may continue in the next; with a value indent, lines filled from a field are indented, wrapped lines too.
 */
export function textBlocks(
  element: TextElement,
  lines: TextLine[]
): TextBlock[] | null {
  const columns = (element.columns ?? 1) > 1;
  const indent = element.style.valueIndentMm ?? 0;
  if (!columns && !indent) return null;
  return lines
    .filter((line) => !line.field || line.text)
    .flatMap((line) =>
      line.text.split('\n').map((text) => ({
        // an empty block would have no height; a line break in the text has one
        text: text || '\u200b',
        style: {
          breakInside: columns && !line.runOn ? 'avoid' : undefined,
          paddingLeft: indent && line.field ? `${indent}mm` : undefined,
        },
      }))
    );
}

/** The text of the lines as one string, for text that flows freely. */
export function joinLines(lines: TextLine[]): string {
  return lines.map((l) => l.text).join('\n');
}

/**
 * Width of the text area for a box width. CSS letter spacing also adds space after the last character,
 * so the area is one spacing wider on the right; the glyphs then still end at the box edge.
 */
export function textWidth(element: TextElement, boxWidth: string): string {
  const spacing = element.style.letterSpacingEm ?? 0;
  return spacing ? `calc(${boxWidth} + ${spacing}em)` : boxWidth;
}

// Templates name 'Noto Sans JP' or 'Noto Sans'; both are drawn with the bundled NotoSansJP from label.css,
// never a system font, so every machine breaks lines the same way.

/** CSS for a text element's text. The renderer and the measuring both use it, so they break lines the same way. */
export function textCss(
  element: TextElement,
  fontSizePt: number
): CSSProperties {
  const s = element.style;
  const columns = element.columns ?? 1;
  // A single-line text never breaks; when it is too wide the fit shrinks it instead.
  const singleLine = !!element.fit?.singleLine;
  return {
    fontFamily: "'LabelNotoSansJP', sans-serif",
    fontSize: `${fontSizePt}pt`,
    fontWeight: s.fontWeight === 'bold' ? 700 : 400,
    fontStyle: s.fontStyle ?? 'normal',
    color: s.color ?? '#000000',
    lineHeight: s.lineHeight ?? 1.2,
    letterSpacing: `${s.letterSpacingEm ?? 0}em`,
    textAlign: s.textAlign ?? 'left',
    whiteSpace: singleLine ? 'pre' : 'pre-wrap',
    lineBreak: 'strict',
    overflowWrap: singleLine ? 'normal' : 'anywhere',
    columnCount: columns > 1 ? columns : undefined,
    columnGap: columns > 1 ? `${element.columnGapMm ?? 4}mm` : undefined,
    columnFill: columns > 1 ? 'balance' : undefined,
    margin: 0,
    padding: 0,
  };
}
