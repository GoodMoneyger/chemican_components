import { TextLine } from './content';
import { Measure } from './fit';
import { TextElement } from './spec-types';
/**
 * Measures text in the browser with the same CSS the renderer uses. Results are kept once the fonts are loaded,
 * so moving a box (e.g. in the layout editor) does not measure its text again.
 */
export declare function domMeasure(element: TextElement, lines: TextLine[]): Measure;
