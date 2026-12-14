import { Field, FieldValue, LabelValues } from './spec-types';
/** Field keys used in a text element's content, in order. */
export declare function placeholderKeys(content: string): string[];
/**
 * The text a field puts on the label. Statements follow the field's SDS format
 * (pattern with {code} and {text}, limit, join); without one they go one per line.
 * Other placeholders in the pattern are dropped.
 */
export declare function valueText(value: FieldValue | undefined, field?: Field | undefined): string;
/** One line of a text element's content, filled. `field` is true for a line that is only a field's value. */
export interface TextLine {
    text: string;
    field: boolean;
}
/**
 * Content with every placeholder replaced by its value, line by line. Missing values become empty.
 * A statement list that is empty drops its line. A bracketed heading drops too when nothing is left below it
 * (up to the next heading),
 * so a template like 「【廃棄】\n{{p_disposal}}」 prints nothing for an SDS without disposal statements.
 */
export declare function resolveLines(content: string, values: LabelValues['values'], fields?: Field[]): TextLine[];
/** Content with every placeholder replaced by its value. Missing values become empty. */
export declare function resolveContent(content: string, values: LabelValues['values'], fields?: Field[]): string;
