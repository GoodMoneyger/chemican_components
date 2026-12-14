import { describe, expect, it } from 'vitest';

import { resolveContent } from './content';
import { fitText, fitTextOrRunOn } from './fit';
import type { Measure } from './fit';
import { layoutPictograms } from './pictogramLayout';
import { textCss } from './textStyle';
import type { PictogramAreaElement, TextElement } from './spec-types';

const MM_PER_PT = 25.4 / 72;

/** Every character is one em wide, like full-width Japanese text. */
const monospace =
  (chars: number): Measure =>
  (widthMm, sizePt) => {
    const em = sizePt * MM_PER_PT;
    const perLine = Math.floor(widthMm / em);
    if (perLine < 1) return { heightMm: em * 1.2, tooWide: true };
    return { heightMm: Math.ceil(chars / perLine) * em * 1.2, tooWide: false };
  };

const text = (extra: Partial<TextElement> = {}): TextElement => ({
  id: 't',
  type: 'text',
  x: 10,
  y: 10,
  w: 50,
  h: 10,
  content: '{{name}}',
  style: { fontSizePt: 20 },
  ...extra,
});

describe('fitText', () => {
  it('keeps text that fits in its box', () => {
    expect(fitText(text(), monospace(5))).toEqual({
      box: { x: 10, y: 10, w: 50, h: 10 },
      fontSizePt: 20,
      fits: true,
    });
  });

  it('reports text without a max box that is too long', () => {
    expect(fitText(text(), monospace(30)).fits).toBe(false);
  });

  it('grows down before it shrinks', () => {
    const el = text({
      fit: { maxBox: { x: 10, y: 10, w: 50, h: 30 }, minFontSizePt: 8 },
    });
    const layout = fitText(el, monospace(12));
    expect(layout.fontSizePt).toBe(20);
    expect(layout.box.y).toBe(10);
    expect(layout.box.h).toBeCloseTo(2 * 20 * MM_PER_PT * 1.2);
  });

  it('gets wider before it grows down, so a slightly longer value does not break', () => {
    const el = text({
      fit: { maxBox: { x: 10, y: 10, w: 100, h: 30 }, minFontSizePt: 8 },
    });
    const layout = fitText(el, monospace(9));
    expect(layout.box).toEqual({ x: 10, y: 10, w: 100, h: 10 });
    expect(layout.fontSizePt).toBe(20);
  });

  it('measures each width and size once', () => {
    const el = text({
      fit: { maxBox: { x: 10, y: 10, w: 50, h: 30 }, minFontSizePt: 8 },
    });
    const seen: string[] = [];
    const counting: Measure = (w, s) => {
      seen.push(`${w}/${s}`);
      return monospace(12)(w, s);
    };
    fitText(el, counting);
    expect(new Set(seen).size).toBe(seen.length);
  });

  it('grows up from the bottom edge', () => {
    const el = text({
      fit: {
        maxBox: { x: 10, y: 0, w: 50, h: 20 },
        grow: 'up',
        minFontSizePt: 8,
      },
    });
    const layout = fitText(el, monospace(12));
    expect(layout.box.y + layout.box.h).toBeCloseTo(20);
  });

  it('widens to the right of left-aligned text when the height cannot grow', () => {
    const el = text({
      fit: { maxBox: { x: 0, y: 10, w: 100, h: 10 }, minFontSizePt: 8 },
    });
    const layout = fitText(el, monospace(12));
    expect(layout).toMatchObject({
      box: { x: 10, w: 90 },
      fontSizePt: 20,
      fits: true,
    });
  });

  it('keeps the centre of centred text when it widens', () => {
    const el = text({
      style: { fontSizePt: 20, textAlign: 'center' },
      fit: { maxBox: { x: 0, y: 10, w: 100, h: 30 }, minFontSizePt: 8 },
    });
    expect(fitText(el, monospace(9)).box).toEqual({
      x: 0,
      y: 10,
      w: 70,
      h: 10,
    });
  });

  it('keeps the right edge of right-aligned text when it widens', () => {
    const el = text({
      style: { fontSizePt: 20, textAlign: 'right' },
      fit: { maxBox: { x: 0, y: 10, w: 100, h: 30 }, minFontSizePt: 8 },
    });
    expect(fitText(el, monospace(8)).box).toEqual({
      x: 0,
      y: 10,
      w: 60,
      h: 10,
    });
  });

  it('shrinks to the largest size that fits', () => {
    const el = text({
      fit: { maxBox: { x: 10, y: 10, w: 50, h: 10 }, minFontSizePt: 8 },
    });
    const layout = fitText(el, monospace(10));
    expect(layout.fits).toBe(true);
    expect(10 * layout.fontSizePt * MM_PER_PT).toBeLessThanOrEqual(50);
    expect(10 * (layout.fontSizePt + 0.25) * MM_PER_PT).toBeGreaterThan(50);
  });

  it('gives up at the minimum size', () => {
    const el = text({
      fit: { maxBox: { x: 10, y: 10, w: 50, h: 10 }, minFontSizePt: 16 },
    });
    expect(fitText(el, monospace(40))).toMatchObject({
      fontSizePt: 16,
      fits: false,
    });
  });

  it('shrinks a single-line text on one line instead of growing down', () => {
    // As the browser measures it with white-space: pre, the text never breaks and is too wide instead.
    const oneLine =
      (chars: number): Measure =>
      (widthMm, sizePt) => {
        const em = sizePt * MM_PER_PT;
        return { heightMm: em * 1.2, tooWide: chars * em > widthMm };
      };
    const el = text({
      fit: {
        maxBox: { x: 10, y: 10, w: 50, h: 40 },
        minFontSizePt: 8,
        singleLine: true,
      },
    });
    const layout = fitText(el, oneLine(10));
    expect(layout.fits).toBe(true);
    expect(10 * layout.fontSizePt * MM_PER_PT).toBeLessThanOrEqual(50);
    expect(layout.box.h).toBe(10);
  });

  it('runs a list on when that fits at a larger size', () => {
    const el = text({
      fit: { maxBox: { x: 10, y: 10, w: 50, h: 10 }, minFontSizePt: 4 },
    });
    // One per line takes many short lines; run on, the same text fills fewer.
    const lines =
      (count: number): Measure =>
      (widthMm, sizePt) => {
        const em = sizePt * MM_PER_PT;
        return { heightMm: count * em * 1.2, tooWide: 3 * em > widthMm };
      };
    const layout = fitTextOrRunOn(el, (tight) => lines(tight ? 1 : 4), true);
    expect(layout.tight).toBe(true);
    expect(layout.fontSizePt).toBeGreaterThan(fitText(el, lines(4)).fontSizePt);
    // One per line wins a tie, and wins when running on does not fit.
    expect(fitTextOrRunOn(el, () => lines(4), true).tight).toBeUndefined();
    const tooWide: Measure = (_, sizePt) => ({
      heightMm: sizePt * MM_PER_PT * 1.2,
      tooWide: true,
    });
    expect(
      fitTextOrRunOn(el, (t) => (t ? tooWide : lines(4)), true).tight
    ).toBeUndefined();
    expect(fitTextOrRunOn(el, (t) => lines(t ? 1 : 4), false).tight).toBe(
      undefined
    );
  });

  it('draws a single-line text without breaking it', () => {
    const fit = { maxBox: { x: 0, y: 0, w: 1, h: 1 }, minFontSizePt: 1 };
    expect(
      textCss(text({ fit: { ...fit, singleLine: true } }), 10)
    ).toMatchObject({ whiteSpace: 'pre' });
    expect(textCss(text({ fit }), 10)).toMatchObject({
      whiteSpace: 'pre-wrap',
    });
  });
});

describe('resolveContent', () => {
  it('fills placeholders and puts statements on their own lines', () => {
    const values = {
      name: { text: 'アセトン', origin: 'sds' as const },
      h: {
        statements: [
          { code: 'H225', text: '引火性の高い液体及び蒸気' },
          { code: 'H319', text: '強い眼刺激' },
        ],
        origin: 'sds' as const,
      },
    };
    expect(resolveContent('{{name}} / {{ h }} / {{missing}}', values)).toBe(
      'アセトン / 引火性の高い液体及び蒸気\n強い眼刺激 / '
    );
  });
});

describe('statement format', () => {
  it('follows the field pattern, limit and join', () => {
    const values = {
      p: {
        statements: [
          { code: 'P210', text: '熱から遠ざけること。' },
          { code: 'P233', text: '容器を密閉しておくこと。' },
          { code: 'P240', text: '容器を接地すること。' },
        ],
        origin: 'sds' as const,
      },
    };
    const field = {
      key: 'p',
      label: 'P',
      kind: 'statement_list' as const,
      source: {
        type: 'sds' as const,
        path: 'section2.p_statements.prevention',
        format: { pattern: '{code} {text}', join: ' ', limit: 2 },
      },
    };
    expect(resolveContent('{{p}}', values, [field])).toBe(
      'P210 熱から遠ざけること。 P233 容器を密閉しておくこと。'
    );
  });

  it('fills repeated placeholders and keeps dollar signs in the text', () => {
    const values = {
      p: {
        statements: [{ code: 'P1', text: 'costs $& and $1' }],
        origin: 'sds' as const,
      },
    };
    const field = {
      key: 'p',
      label: 'P',
      kind: 'statement_list' as const,
      source: {
        type: 'sds' as const,
        path: 'section2.p_statements.prevention',
        format: { pattern: '{code}: {text} ({code})' },
      },
    };
    expect(resolveContent('{{p}}', values, [field])).toBe(
      'P1: costs $& and $1 (P1)'
    );
  });

  it('drops placeholders a statement cannot fill', () => {
    const values = {
      h: {
        statements: [{ code: 'H225', text: '引火性の高い液体及び蒸気' }],
        origin: 'sds' as const,
      },
    };
    const field = {
      key: 'h',
      label: 'H',
      kind: 'statement_list' as const,
      source: {
        type: 'sds' as const,
        path: 'section2.h_statements',
        format: { pattern: '{name} {code}: {text}' },
      },
    };
    expect(resolveContent('{{h}}', values, [field])).toBe(
      'H225: 引火性の高い液体及び蒸気'
    );
  });
});

describe('layoutPictograms', () => {
  const area: PictogramAreaElement = {
    id: 'p',
    type: 'pictogram_area',
    field: 'p',
    x: 0,
    y: 0,
    w: 70,
    h: 20,
  };

  it('lays out squares in a row, limited by the height', () => {
    expect(layoutPictograms(area, 3).map((b) => b.x)).toEqual([0, 21, 42]);
    expect(layoutPictograms(area, 3)[0].w).toBe(20);
  });

  it('shrinks to fit the width and keeps at most maxCount', () => {
    const boxes = layoutPictograms({ ...area, maxCount: 4 }, 6);
    expect(boxes).toHaveLength(4);
    expect(boxes[0].w).toBeCloseTo((70 - 3) / 4);
  });

  it('centres a column', () => {
    const boxes = layoutPictograms(
      { ...area, w: 20, h: 70, direction: 'column', align: 'center' },
      2
    );
    expect(boxes[0].y).toBeCloseTo((70 - 41) / 2);
  });
});
