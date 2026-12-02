import { Measure } from './fit';
import { TextElement } from './spec-types';
/** Measures text in the browser with the same CSS the renderer uses. */
export declare function domMeasure(element: TextElement, text: string): Measure;
