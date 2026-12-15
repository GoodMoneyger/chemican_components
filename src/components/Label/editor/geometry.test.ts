import { describe, expect, it } from 'vitest';

import type { ImageElement, Page, TextElement } from '../spec-types';

import {
  applyEdit,
  isEditable,
  maxBoxIsBox,
  resizeBox,
  sameLayout,
  withElement,
} from './geometry';

const page: Page = { widthMm: 100, heightMm: 50 };

const text: TextElement = {
  id: 'name',
  type: 'text',
  x: 10,
  y: 10,
  w: 30,
  h: 8,
  content: '{{product_name}}',
  style: { fontSizePt: 12 },
  fit: { maxBox: { x: 10, y: 10, w: 50, h: 20 }, minFontSizePt: 8 },
};

const image: ImageElement = {
  id: 'logo',
  type: 'image',
  x: 80,
  y: 5,
  w: 15,
  h: 10,
};

describe('applyEdit', () => {
  it('moves a box in steps of 0.1 mm', () => {
    const moved = applyEdit(
      image,
      { target: 'box', dx: -3.04, dy: 1.26 },
      page
    );
    expect(moved).toMatchObject({ x: 77, y: 6.3, w: 15, h: 10 });
  });

  it('keeps a moved box on the page', () => {
    const moved = applyEdit(image, { target: 'box', dx: 50, dy: -20 }, page);
    expect(moved).toMatchObject({ x: 85, y: 0 });
  });

  it('moves a text max box along with the text', () => {
    const moved = applyEdit(text, { target: 'box', dx: 5, dy: 2 }, page);
    expect(moved).toMatchObject({ x: 15, y: 12 });
    expect(moved.fit?.maxBox).toEqual({ x: 15, y: 12, w: 50, h: 20 });
  });

  it('keeps the max box around the text when the max box hits the page edge', () => {
    const moved = applyEdit(text, { target: 'box', dx: 50, dy: 0 }, page);
    expect(moved.x).toBe(60);
    expect(moved.fit?.maxBox).toEqual({ x: 50, y: 10, w: 50, h: 20 });
  });

  it('widens the max box when the box is resized past it', () => {
    const resized = applyEdit(
      text,
      { target: 'box', handle: 'se', dx: 25, dy: 15 },
      page
    );
    expect(resized).toMatchObject({ x: 10, y: 10, w: 55, h: 23 });
    expect(resized.fit?.maxBox).toEqual({ x: 10, y: 10, w: 55, h: 23 });
  });

  it('resizes the max box but never smaller than the box', () => {
    const grown = applyEdit(
      { ...text, fit: { ...text.fit!, grow: 'both' } },
      { target: 'maxBox', handle: 'n', dx: 0, dy: -4 },
      page
    );
    expect(grown.fit?.maxBox).toEqual({ x: 10, y: 6, w: 50, h: 24 });
    expect(grown).toMatchObject({ x: 10, y: 10, w: 30, h: 8 });

    const shrunk = applyEdit(
      text,
      { target: 'maxBox', handle: 'e', dx: -40, dy: 0 },
      page
    );
    expect(shrunk.fit?.maxBox).toEqual({ x: 10, y: 10, w: 30, h: 20 });
  });

  it('ignores a max box edit on a text without one', () => {
    const plain = { ...text, fit: null };
    expect(
      applyEdit(plain, { target: 'maxBox', handle: 'n', dx: 0, dy: -4 }, page)
    ).toBe(plain);
  });

  it('keeps the max box edge that grow does not use', () => {
    const down = applyEdit(
      text,
      { target: 'maxBox', handle: 'nw', dx: -2, dy: -4 },
      page
    );
    expect(down.fit?.maxBox).toEqual({ x: 8, y: 10, w: 52, h: 20 });

    const up = { ...text, fit: { ...text.fit!, grow: 'up' as const } };
    expect(
      applyEdit(up, { target: 'maxBox', handle: 's', dx: 0, dy: 5 }, page)
    ).toBe(up);
    expect(
      applyEdit(up, { target: 'maxBox', handle: 'n', dx: 0, dy: -4 }, page).fit
        ?.maxBox
    ).toEqual({ x: 10, y: 6, w: 50, h: 24 });
  });

  it('leaves the max box of a rotated text alone', () => {
    const rotated = { ...text, rotation: 90 };
    expect(
      applyEdit(rotated, { target: 'maxBox', handle: 'e', dx: 5, dy: 0 }, page)
    ).toBe(rotated);
  });

  it('only moves a rotated element', () => {
    const rotated = { ...image, x: 10, rotation: 90 };
    const edited = applyEdit(
      rotated,
      { target: 'box', handle: 'se', dx: 5, dy: 5 },
      page
    );
    expect(edited).toMatchObject({ x: 15, y: 10, w: 15, h: 10 });
  });
});

describe('one box', () => {
  const oneBox: TextElement = {
    ...text,
    fit: { ...text.fit!, maxBox: { x: 10, y: 10, w: 30, h: 8 } },
  };

  it('sees a text whose max box is its box', () => {
    expect(maxBoxIsBox(oneBox)).toBe(true);
    expect(maxBoxIsBox(text)).toBe(false);
    expect(maxBoxIsBox(image)).toBe(false);
  });

  it('keeps the max box equal to the box when it is moved or resized', () => {
    const moved = applyEdit(oneBox, { target: 'box', dx: 5, dy: 2 }, page);
    expect(moved.fit?.maxBox).toEqual({ x: 15, y: 12, w: 30, h: 8 });
    const shrunk = applyEdit(
      oneBox,
      { target: 'box', handle: 'se', dx: -10, dy: -2 },
      page
    );
    expect(shrunk).toMatchObject({ w: 20, h: 6 });
    expect(maxBoxIsBox(shrunk)).toBe(true);
  });
});

describe('sameLayout', () => {
  it('sees a move that snaps to nothing as no change', () => {
    const jiggled = applyEdit(
      text,
      { target: 'box', dx: 0.03, dy: -0.02 },
      page
    );
    expect(sameLayout(jiggled, text)).toBe(true);
    const moved = applyEdit(text, { target: 'box', dx: 0.1, dy: 0 }, page);
    expect(sameLayout(moved, text)).toBe(false);
  });
});

describe('resizeBox', () => {
  it('keeps at least 1 mm and stays on the page', () => {
    const box = { x: 10, y: 10, w: 5, h: 5 };
    expect(resizeBox(box, 'w', 20, 0, page)).toEqual({
      x: 14,
      y: 10,
      w: 1,
      h: 5,
    });
    expect(resizeBox(box, 'nw', -20, -20, page)).toEqual({
      x: 0,
      y: 0,
      w: 15,
      h: 15,
    });
  });
});

describe('isEditable and withElement', () => {
  it('lets only boxes be edited, and replaces one element by id', () => {
    expect(isEditable(text)).toBe(true);
    expect(
      isEditable({ ...image, type: 'line', x1: 0, y1: 0, x2: 1, y2: 1 })
    ).toBe(false);
    const template = {
      page,
      language: 'ja' as const,
      fields: [],
      elements: [text, image],
    };
    const next = withElement(template, { ...image, x: 1 });
    expect(next.elements[1]).toMatchObject({ x: 1 });
    expect(next.elements[0]).toBe(text);
  });
});
