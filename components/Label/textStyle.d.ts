import { CSSProperties } from '../../../node_modules/react';
import { TextLine } from './content';
import { TextElement } from './spec-types';
export declare const PX_PER_MM: number;
/** One line of text drawn as its own block: a statement, a heading, or a line of a field's value. */
export interface TextBlock {
    text: string;
    style: CSSProperties;
}
/**
 * The text as separate blocks, or null when it flows as one text. In columns, each line (e.g. one statement)
 * stays whole in one column, except a list run on in one paragraph, which may continue in the next; with a value indent, lines filled from a field are indented, wrapped lines too.
 */
export declare function textBlocks(element: TextElement, lines: TextLine[]): TextBlock[] | null;
/** The text of the lines as one string, for text that flows freely. */
export declare function joinLines(lines: TextLine[]): string;
/**
 * Width of the text area for a box width. CSS letter spacing also adds space after the last character,
 * so the area is one spacing wider on the right; the glyphs then still end at the box edge.
 */
export declare function textWidth(element: TextElement, boxWidth: string): string;
/** CSS for a text element's text. The renderer and the measuring both use it, so they break lines the same way. */
export declare function textCss(element: TextElement, fontSizePt: number): CSSProperties;
