import { TextLayout } from './fit';
import { Box, TemplateDocument } from './spec-types';
export interface FieldRegion {
    /** Fields the element shows, in the order they first appear. */
    fields: string[];
    elementId: string;
    box: Box;
    rotation: number;
}
/**
 * Where fields are drawn: one region per element that shows at least one, in document order.
 * Text elements use their fitted box when one is known.
 */
export declare function fieldRegions(template: TemplateDocument, layouts?: Record<string, TextLayout>): FieldRegion[];
