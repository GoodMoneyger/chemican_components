import type { TextLine } from './content';
import type { Measure } from './fit';
import type { TextElement } from './spec-types';
import {
  PX_PER_MM,
  joinLines,
  textBlocks,
  textCss,
  textWidth,
} from './textStyle';

let probe: HTMLDivElement | null = null;

function getProbe(): HTMLDivElement {
  if (!probe || !probe.isConnected) {
    probe = document.createElement('div');
    probe.setAttribute('aria-hidden', 'true');
    Object.assign(probe.style, {
      position: 'absolute',
      left: '-100000px',
      top: '0',
      visibility: 'hidden',
    });
    document.body.appendChild(probe);
  }
  return probe;
}

const cache = new Map<string, ReturnType<Measure>>();
const CACHE_SIZE = 5000;

/**
 * Measures text in the browser with the same CSS the renderer uses. Results are kept once the fonts are loaded,
 * so moving a box (e.g. in the layout editor) does not measure its text again.
 */
export function domMeasure(element: TextElement, lines: TextLine[]): Measure {
  const { style, columns, columnGapMm } = element;
  return (widthMm, fontSizePt) => {
    const key = JSON.stringify([
      style,
      columns,
      columnGapMm,
      lines,
      widthMm,
      fontSizePt,
    ]);
    const known = cache.get(key);
    if (known) return known;
    const result = measureNow(element, lines, widthMm, fontSizePt);
    if (document.fonts?.status === 'loaded') {
      if (cache.size >= CACHE_SIZE) cache.clear();
      cache.set(key, result);
    }
    return result;
  };
}

function measureNow(
  element: TextElement,
  lines: TextLine[],
  widthMm: number,
  fontSizePt: number
): ReturnType<Measure> {
  const el = getProbe();
  el.removeAttribute('style');
  Object.assign(el.style, {
    position: 'absolute',
    left: '-100000px',
    top: '0',
    visibility: 'hidden',
  });
  const css = Object.entries(textCss(element, fontSizePt)).filter(
    ([, v]) => v !== undefined
  );
  Object.assign(el.style, Object.fromEntries(css), {
    width: textWidth(element, `${widthMm}mm`),
    height: 'auto',
  });
  const blocks = textBlocks(element, lines);
  if (blocks) {
    el.replaceChildren(
      ...blocks.map((block) => {
        const div = document.createElement('div');
        Object.assign(div.style, block.style);
        div.textContent = block.text;
        return div;
      })
    );
  } else {
    el.textContent = joinLines(lines);
  }
  return {
    heightMm: el.scrollHeight / PX_PER_MM,
    tooWide: el.scrollWidth > el.clientWidth + 1,
  };
}
