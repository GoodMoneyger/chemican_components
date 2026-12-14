import type { Box, TextElement } from './spec-types';

/** Height in mm the text needs at this width and font size, and whether a line is wider than the width. */
export type Measure = (
  widthMm: number,
  fontSizePt: number
) => { heightMm: number; tooWide: boolean };

export interface TextLayout {
  box: Box;
  fontSizePt: number;
  fits: boolean;
  /** Lists are run on with their joinWhenTight, as that fits better than one item per line. */
  tight?: boolean;
}

const STEP_PT = 0.25;

/**
 * Where a text element goes and at what size, for the text it holds.
 *
 * Without `fit` the text stays in its box at its size. With `fit` it first gets wider within the max box at
 * its box's height, keeping its aligned edge or centre in place, so a value a bit longer than the sample does not break, then grows in the grow direction
 * (at its box's width, then the max box's width) and then shrinks, down to the minimum font size.
 * Text that still does not fit is placed in the full max box at the minimum size, with `fits: false`.
 */
export function fitText(element: TextElement, measure: Measure): TextLayout {
  const box: Box = { x: element.x, y: element.y, w: element.w, h: element.h };
  const size = element.style.fontSizePt;
  const fit = element.fit;
  if (!fit) {
    const m = measure(box.w, size);
    return {
      box,
      fontSizePt: size,
      fits: !m.tooWide && m.heightMm <= box.h + 0.01,
    };
  }

  const max = fit.maxBox;
  const room = roomFor(box, max, fit.grow ?? 'down');
  const own: Span = { x: box.x, w: box.w };
  const full: Span = { x: max.x, w: Math.max(box.w, max.w) };
  const measured = new Map<string, ReturnType<Measure>>();
  const tryAt = (w: number, s: number, height = room) => {
    const key = `${w}/${s}`;
    const m = measured.get(key) ?? measure(w, s);
    measured.set(key, m);
    return !m.tooWide && m.heightMm <= height + 0.01 ? m.heightMm : null;
  };

  const attempts: [number, Span[]][] = [
    [box.h, [own, widen(box, max, element.style.textAlign)]],
    [room, [own, full]],
  ];
  for (const [height, spans] of attempts) {
    for (const span of spans) {
      if (span.w < box.w) continue;
      const h = tryAt(span.w, size, height);
      if (h !== null)
        return {
          box: place(box, max, span, h, element),
          fontSizePt: size,
          fits: true,
        };
    }
  }

  const w = full.w;
  let lo = fit.minFontSizePt;
  let hi = size;
  if (tryAt(w, lo) === null) {
    return {
      box: place(box, max, full, room, element),
      fontSizePt: lo,
      fits: false,
    };
  }
  while (hi - lo > STEP_PT) {
    const mid = (lo + hi) / 2;
    if (tryAt(w, mid) !== null) lo = mid;
    else hi = mid;
  }
  const s = Math.max(fit.minFontSizePt, Math.floor(lo / STEP_PT) * STEP_PT);
  return {
    box: place(box, max, full, tryAt(w, s) ?? room, element),
    fontSizePt: s,
    fits: true,
  };
}

/**
 * Like fitText, for a text whose lists can also run on (`canRunOn`). One item per line is kept unless it does not
 * fit at the text's own size and running on fits at a larger size, or fits where one per line does not.
 */
export function fitTextOrRunOn(
  element: TextElement,
  measure: (tight: boolean) => Measure,
  canRunOn: boolean
): TextLayout {
  const normal = fitText(element, measure(false));
  if (
    !canRunOn ||
    (normal.fits && normal.fontSizePt >= element.style.fontSizePt)
  )
    return normal;
  const tight = fitText(element, measure(true));
  const better =
    (tight.fits && !normal.fits) ||
    (tight.fits === normal.fits && tight.fontSizePt > normal.fontSizePt);
  return better ? { ...tight, tight: true } : normal;
}

interface Span {
  x: number;
  w: number;
}

/** The widest span within the max box that keeps the text's aligned edge (or centre) where it is. */
function widen(
  box: Box,
  max: Box,
  align: TextElement['style']['textAlign']
): Span {
  const right = box.x + box.w;
  if (align === 'right') return { x: max.x, w: right - max.x };
  if (align === 'center') {
    const centre = box.x + box.w / 2;
    const half = Math.min(centre - max.x, max.x + max.w - centre);
    return { x: centre - half, w: 2 * half };
  }
  return { x: box.x, w: max.x + max.w - box.x };
}

function roomFor(box: Box, max: Box, grow: 'down' | 'up' | 'both'): number {
  if (grow === 'down') return max.y + max.h - box.y;
  if (grow === 'up') return box.y + box.h - max.y;
  return max.h;
}

function place(
  box: Box,
  max: Box,
  span: Span,
  needed: number,
  element: TextElement
): Box {
  const h = Math.max(box.h, needed);
  const grow = element.fit?.grow ?? 'down';
  let y = box.y;
  if (grow === 'up') y = box.y + box.h - h;
  if (grow === 'both')
    y = clamp(box.y + box.h / 2 - h / 2, max.y, max.y + max.h - h);
  return { x: span.x, y, w: span.w, h };
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(Math.max(v, lo), hi);
}
