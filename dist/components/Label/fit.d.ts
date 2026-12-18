import { Box, TextElement } from './spec-types';
/** Height in mm the text needs at this width and font size, and whether a line is wider than the width. */
export type Measure = (widthMm: number, fontSizePt: number) => {
    heightMm: number;
    tooWide: boolean;
};
export interface TextLayout {
    box: Box;
    fontSizePt: number;
    fits: boolean;
    /** Lists are run on with their joinWhenTight, as that fits better than one item per line. */
    tight?: boolean;
}
/**
 * Where a text element goes and at what size, for the text it holds.
 *
 * Without `fit` the text stays in its box at its size. With `fit` it first gets wider within the max box at
 * its box's height, keeping its aligned edge or centre in place, so a value a bit longer than the sample does not break, then grows in the grow direction
 * (at its box's width, then the max box's width) and then shrinks, down to the minimum font size.
 * Text that still does not fit is placed in the full max box at the minimum size, with `fits: false`.
 */
export declare function fitText(element: TextElement, measure: Measure): TextLayout;
/**
 * Like fitText, for a text whose lists can also run on (`canRunOn`). One item per line is kept unless it does not
 * fit at the text's own size and running on fits at a larger size, or fits where one per line does not.
 */
export declare function fitTextOrRunOn(element: TextElement, measure: (tight: boolean) => Measure, canRunOn: boolean): TextLayout;
