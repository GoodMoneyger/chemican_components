import { Box, Page, TemplateDocument } from '../spec-types';
export type Element = TemplateDocument['elements'][number];
export type EditableElement = Extract<Element, {
    type: 'text' | 'image' | 'pictogram_area' | 'barcode';
}>;
export type Handle = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';
/** What a drag changes: the element's box or a text's max box, moved or resized at a handle. */
export interface Edit {
    target: 'box' | 'maxBox';
    handle?: Handle | undefined;
    dx: number;
    dy: number;
}
/** Edits move in steps of 0.1 mm. */
export declare const STEP_MM = 0.1;
export declare function isEditable(element: Element): element is EditableElement;
/** Rotated elements can only be moved: their handles would not sit on the drawn box. */
export declare function canResize(element: EditableElement): boolean;
/**
 * The max box edge text fitting never reads: a text growing down only uses the bottom edge, one growing up only
 * the top edge. The editor keeps that edge where it is.
 */
export declare function unusedMaxEdge(element: EditableElement): 'n' | 's' | undefined;
/** Whether two versions of an element have the same box and max box. */
export declare function sameLayout(a: EditableElement, b: EditableElement): boolean;
/** One box: a text whose max box is its own box, so there is no second box to show or drag. */
export declare function maxBoxIsBox(element: EditableElement): boolean;
export declare function boxOf(element: EditableElement): Box;
/**
 * The element after an edit, kept on the page. A text's max box always holds its box:
 * moving the text moves its max box along, and a box resized past the max box widens it.
 */
export declare function applyEdit<T extends EditableElement>(element: T, edit: Edit, page: Page): T;
export declare function moveBox(box: Box, dx: number, dy: number, page: Page): Box;
export declare function resizeBox(box: Box, handle: Handle, dx: number, dy: number, page: Page): Box;
export declare function union(a: Box, b: Box): Box;
/** The template with one element replaced. */
export declare function withElement(template: TemplateDocument, element: Element): TemplateDocument;
