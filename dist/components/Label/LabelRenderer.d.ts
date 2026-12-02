import { TextLayout } from './fit';
import { LabelValues, TemplateDocument } from './spec-types';
export interface LabelRendererProps {
    template: TemplateDocument;
    values: LabelValues['values'];
    /** Turns a stored asset path (e.g. gs://…) into a URL the browser can load. */
    resolveAsset?: (path: string) => string;
    /** Screen pixels per CSS pixel. 1 draws the label at its real size. */
    scale?: number;
    /** Called with each text element's final box and font size, e.g. to flag fields that do not fit. */
    onLayout?: (layouts: Record<string, TextLayout>) => void;
    className?: string;
}
/**
 * Draws a label from a template and its values, in mm. Admin, V2 and the PDF all use this, so a label
 * looks the same on screen and in print. Elements are drawn in document order; later ones are on top.
 */
export declare function LabelRenderer({ template, values, resolveAsset, scale, onLayout, className, }: LabelRendererProps): import("react/jsx-runtime").JSX.Element;
