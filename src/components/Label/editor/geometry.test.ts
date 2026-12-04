import { describe, expect, it } from 'vitest';

import type { ImageElement, Page, TextElement } from '../spec-types';

import { applyEdit, isEditable, resizeBox, withElement } from './geometry';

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
      text,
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
