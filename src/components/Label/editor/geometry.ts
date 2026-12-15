import type { Box, Page, TemplateDocument } from '../spec-types';

export type Element = TemplateDocument['elements'][number];
export type EditableElement = Extract<
  Element,
  { type: 'text' | 'image' | 'pictogram_area' | 'barcode' }
>;

export type Handle = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

/** What a drag changes: the element's box or a text's max box, moved or resized at a handle. */
export interface Edit {
  target: 'box' | 'maxBox';
  handle?: Handle | undefined;
  dx: number;
  dy: number;
}

/** Edits move in steps of 0.1 mm. */
export const STEP_MM = 0.1;
const MIN_SIZE_MM = 1;

export function isEditable(element: Element): element is EditableElement {
  return (
    element.type === 'text' ||
    element.type === 'image' ||
    element.type === 'pictogram_area' ||
    element.type === 'barcode'
  );
}

/** Rotated elements can only be moved: their handles would not sit on the drawn box. */
export function canResize(element: EditableElement): boolean {
  return !element.rotation;
}

/**
 * The max box edge text fitting never reads: a text growing down only uses the bottom edge, one growing up only
 * the top edge. The editor keeps that edge where it is.
 */
export function unusedMaxEdge(element: EditableElement): 'n' | 's' | undefined {
  if (element.type !== 'text' || !element.fit) return undefined;
  const grow = element.fit.grow ?? 'down';
  return grow === 'down' ? 'n' : grow === 'up' ? 's' : undefined;
}

/** Whether two versions of an element have the same box and max box. */
export function sameLayout(a: EditableElement, b: EditableElement): boolean {
  const layout = (e: EditableElement) =>
    JSON.stringify([boxOf(e), e.type === 'text' ? e.fit?.maxBox : null]);
  return layout(a) === layout(b);
}

/** One box: a text whose max box is its own box, so there is no second box to show or drag. */
export function maxBoxIsBox(element: EditableElement): boolean {
  return (
    element.type === 'text' &&
    !!element.fit &&
    JSON.stringify(tidy(element.fit.maxBox)) ===
      JSON.stringify(tidy(boxOf(element)))
  );
}

export function boxOf(element: EditableElement): Box {
  return { x: element.x, y: element.y, w: element.w, h: element.h };
}

/**
 * The element after an edit, kept on the page. A text's max box always holds its box:
 * moving the text moves its max box along, and a box resized past the max box widens it.
 */
export function applyEdit<T extends EditableElement>(
  element: T,
  edit: Edit,
  page: Page
): T {
  const dx = snap(edit.dx);
  const dy = snap(edit.dy);
  const box = boxOf(element);
  const maxBox = element.type === 'text' ? element.fit?.maxBox : undefined;

  if (edit.target === 'maxBox') {
    if (
      !maxBox ||
      !edit.handle ||
      element.type !== 'text' ||
      !element.fit ||
      !canResize(element)
    )
      return element;
    const handle = edit.handle.replace(unusedMaxEdge(element) ?? '', '');
    if (!handle) return element;
    const resized = resizeBox(maxBox, handle as Handle, dx, dy, page);
    return {
      ...element,
      fit: { ...element.fit, maxBox: tidy(union(resized, box)) },
    };
  }

  const next =
    edit.handle && canResize(element)
      ? resizeBox(box, edit.handle, dx, dy, page)
      : moveBox(box, dx, dy, page);
  const moved = { ...element, ...tidy(next) };
  if (moved.type !== 'text' || !moved.fit || !maxBox) return moved;
  // One box: a text whose max box is its box keeps them the same, so the area stays what staff drew.
  if (maxBoxIsBox(element))
    return { ...moved, fit: { ...moved.fit, maxBox: tidy(next) } };

  const nextMax = edit.handle
    ? union(maxBox, next)
    : union(moveBox(maxBox, next.x - box.x, next.y - box.y, page), next);
  return { ...moved, fit: { ...moved.fit, maxBox: tidy(nextMax) } };
}

export function moveBox(box: Box, dx: number, dy: number, page: Page): Box {
  return {
    ...box,
    x: clamp(box.x + dx, 0, Math.max(0, page.widthMm - box.w)),
    y: clamp(box.y + dy, 0, Math.max(0, page.heightMm - box.h)),
  };
}

export function resizeBox(
  box: Box,
  handle: Handle,
  dx: number,
  dy: number,
  page: Page
): Box {
  let left = box.x;
  let top = box.y;
  let right = box.x + box.w;
  let bottom = box.y + box.h;
  if (handle.includes('w')) left = clamp(left + dx, 0, right - MIN_SIZE_MM);
  if (handle.includes('e'))
    right = clamp(right + dx, left + MIN_SIZE_MM, page.widthMm);
  if (handle.includes('n')) top = clamp(top + dy, 0, bottom - MIN_SIZE_MM);
  if (handle.includes('s'))
    bottom = clamp(bottom + dy, top + MIN_SIZE_MM, page.heightMm);
  return { x: left, y: top, w: right - left, h: bottom - top };
}

export function union(a: Box, b: Box): Box {
  const x = Math.min(a.x, b.x);
  const y = Math.min(a.y, b.y);
  return {
    x,
    y,
    w: Math.max(a.x + a.w, b.x + b.w) - x,
    h: Math.max(a.y + a.h, b.y + b.h) - y,
  };
}

/** The template with one element replaced. */
export function withElement(
  template: TemplateDocument,
  element: Element
): TemplateDocument {
  return {
    ...template,
    elements: template.elements.map((e) => (e.id === element.id ? element : e)),
  };
}

function snap(v: number): number {
  return Math.round(v / STEP_MM) * STEP_MM;
}

/** Drops float noise such as 12.300000000000001. */
function tidy(box: Box): Box {
  const r = (v: number) => Math.round(v * 1000) / 1000;
  return { x: r(box.x), y: r(box.y), w: r(box.w), h: r(box.h) };
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(Math.max(v, lo), hi);
}
