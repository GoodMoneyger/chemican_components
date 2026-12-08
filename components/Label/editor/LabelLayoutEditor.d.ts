import { ReactNode } from '../../../../node_modules/react';
import { LabelRendererProps } from '../LabelRenderer';
import { TemplateDocument } from '../spec-types';
import { EditableElement } from './geometry';
/** How an element's box is marked, e.g. in the color of its field's source. */
export interface ElementMark {
    color?: string;
    label?: ReactNode;
    dashed?: boolean;
}
export interface LabelLayoutEditorProps extends Omit<LabelRendererProps, 'template' | 'values' | 'className'> {
    template: TemplateDocument;
    /** Field values to draw; without them only the template's own text and images show. */
    values?: LabelRendererProps['values'];
    /** Called with the changed template when a drag or a key press ends. */
    onChange: (template: TemplateDocument) => void;
    /** Selected element id. Leave out to let the editor keep the selection itself. */
    selectedId?: string | null;
    onSelect?: (id: string | null) => void;
    /** Marks an element's box; return nothing to leave it unmarked. */
    markElement?: (element: EditableElement) => ElementMark | undefined;
    /** Show every text's max box, not only the selected one's. */
    showMaxBoxes?: boolean;
    className?: string;
}
/**
 * Moves and resizes the boxes of a label: text, image, pictogram and barcode boxes, and the max box a text may grow
 * into. The label itself is drawn by LabelRenderer, so the editor shows exactly what the PDF prints.
 * Arrow keys move the selected box by 0.1 mm, with Shift by 1 mm.
 */
export declare function LabelLayoutEditor({ template, onChange, selectedId: selectedProp, onSelect, markElement, showMaxBoxes, scale, onLayout, className, values, ...rendererProps }: LabelLayoutEditorProps): import("react/jsx-runtime").JSX.Element;
