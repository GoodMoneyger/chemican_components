import { Field, FieldValue, LabelValues } from './spec-types';
/** Field keys used in a text element's content, in order. */
export declare function placeholderKeys(content: string): string[];
/**
 * The text a field puts on the label. Statements follow the field's SDS format
 * (pattern with {code} and {text}, limit, join); without one they go one per line.
 * Other placeholders in the pattern are dropped.
 */
export declare function valueText(value: FieldValue | undefined, field?: Field | undefined): string;
/** Content with every placeholder replaced by its value. Missing values become empty. */
export declare function resolveContent(content: string, values: LabelValues['values'], fields?: Field[]): string;
