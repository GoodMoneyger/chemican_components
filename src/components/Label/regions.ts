import { placeholderKeys } from './content';
import type { TextLayout } from './fit';
import type { Box, TemplateDocument } from './spec-types';

export interface FieldRegion {
  field: string;
  elementId: string;
  box: Box;
  rotation: number;
}

/**
 * Where each field is drawn: one region per element that shows it, in document order.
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
    if (!box) continue;
    const { x, y, w, h } = box;
    const rotation = 'rotation' in element ? (element.rotation ?? 0) : 0;
    for (const field of Array.from(new Set(keys)))
      regions.push({
        field,
        elementId: element.id,
        box: { x, y, w, h },
        rotation,
      });
  }
  return regions;
}
