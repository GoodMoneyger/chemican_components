import { placeholderKeys } from './content';
import type { TextLayout } from './fit';
import type { Box, TemplateDocument } from './spec-types';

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
export function fieldRegions(
  template: TemplateDocument,
  layouts: Record<string, TextLayout> = {}
): FieldRegion[] {
  const regions: FieldRegion[] = [];
  for (const element of template.elements) {
    let keys: string[] = [];
    let box: Box | undefined;
    if (element.type === 'text') {
      keys = placeholderKeys(element.content);
      box = layouts[element.id]?.box ?? element;
    } else if (
      (element.type === 'image' ||
        element.type === 'pictogram_area' ||
        element.type === 'barcode') &&
      element.field
    ) {
      keys = [element.field];
      box = element;
    }
    if (!box || keys.length === 0) continue;
    const { x, y, w, h } = box;
    regions.push({
      fields: Array.from(new Set(keys)),
      elementId: element.id,
      box: { x, y, w, h },
      rotation: 'rotation' in element ? (element.rotation ?? 0) : 0,
    });
  }
  return regions;
}
