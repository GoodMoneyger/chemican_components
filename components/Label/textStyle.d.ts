import { CSSProperties } from '../../../node_modules/react';
import { TextElement } from './spec-types';
export declare const PX_PER_MM: number;
/** In columns, each line (e.g. one statement) stays whole in one column. */
export declare const KEEP_LINE_WHOLE: {
    readonly breakInside: "avoid";
};
/** Lines that must stay whole, or null when the text flows freely. */
export declare function wholeLines(element: TextElement, text: string): string[] | null;
/**
 * Width of the text area for a box width. CSS letter spacing also adds space after the last character,
 * so the area is one spacing wider on the right; the glyphs then still end at the box edge.
 */
export declare function textWidth(element: TextElement, boxWidth: string): string;
/** CSS for a text element's text. The renderer and the measuring both use it, so they break lines the same way. */
export declare function textCss(element: TextElement, fontSizePt: number): CSSProperties;
