import { describe, expect, it } from 'vitest';

import { fieldRegions } from './regions';
import type { TemplateDocument } from './spec-types';

const template = (
  elements: TemplateDocument['elements']
): TemplateDocument => ({
  page: { widthMm: 100, heightMm: 50 },
  language: 'ja',
  fields: [],
  elements,
});

describe('fieldRegions', () => {
  it('gives each field of a text element the element box', () => {
    const regions = fieldRegions(
      template([
        {
          id: 'lot',
          type: 'text',
          x: 1,
          y: 2,
          w: 30,
          h: 5,
          content: 'ロット {{lot}} 製造日 {{produced}} {{lot}}',
          style: { fontSizePt: 8 },
        },
      ])
    );
    expect(regions.map((r) => r.field)).toEqual(['lot', 'produced']);
    expect(regions[0]?.box).toEqual({ x: 1, y: 2, w: 30, h: 5 });
  });

  it('uses the fitted box of a text element', () => {
    const regions = fieldRegions(
      template([
        {
          id: 'name',
          type: 'text',
          x: 0,
          y: 0,
          w: 10,
          h: 5,
          content: '{{product_name}}',
          style: { fontSizePt: 8 },
        },
      ]),
      { name: { box: { x: 0, y: 0, w: 20, h: 8 }, fontSizePt: 6, fits: true } }
    );
    expect(regions[0]?.box).toEqual({ x: 0, y: 0, w: 20, h: 8 });
  });

  it('includes image, pictogram and barcode fields and skips static elements', () => {
    const regions = fieldRegions(
      template([
        { id: 'frame', type: 'rect', x: 0, y: 0, w: 100, h: 50 },
        { id: 'logo', type: 'image', x: 1, y: 1, w: 9, h: 9, field: 'logo' },
        { id: 'deco', type: 'image', x: 1, y: 1, w: 9, h: 9, asset: 'deco' },
        {
          id: 'pics',
          type: 'pictogram_area',
          x: 50,
          y: 0,
          w: 40,
          h: 20,
          field: 'pictograms',
        },
        {
          id: 'jan',
          type: 'barcode',
          x: 60,
          y: 30,
          w: 30,
          h: 15,
          symbology: 'ean13',
          field: 'jan_code',
        },
      ] as TemplateDocument['elements'])
    );
    expect(regions.map((r) => [r.elementId, r.field])).toEqual([
      ['logo', 'logo'],
      ['pics', 'pictograms'],
      ['jan', 'jan_code'],
    ]);
  });
});
