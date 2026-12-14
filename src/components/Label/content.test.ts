import { describe, expect, it } from 'vitest';

import { canRunOn, resolveLines } from './content';
import type { Field, LabelValues, TextElement } from './spec-types';
import { textBlocks } from './textStyle';

const statements = (key: string): Field => ({
  key,
  label: key,
  kind: 'statement_list',
  source: { type: 'sds', path: 'section2.p_statements' },
});
const FIELDS: Field[] = [
  statements('p_prevention'),
  statements('p_disposal'),
  { key: 'batch', label: 'batch', kind: 'text', source: { type: 'per_print' } },
];
const VALUES: LabelValues['values'] = {
  p_prevention: {
    statements: [{ text: '火気厳禁。' }, { text: '容器を密閉しておくこと。' }],
    origin: 'sds',
  },
};
const BLOCK = '【安全対策】\n{{p_prevention}}\n【廃棄】\n{{p_disposal}}';

describe('resolveLines', () => {
  it('marks lines that are only a field value', () => {
    expect(resolveLines(BLOCK, VALUES, FIELDS).slice(0, 2)).toEqual([
      { text: '【安全対策】', field: false },
      { text: '火気厳禁。\n容器を密閉しておくこと。', field: true },
    ]);
  });

  it('drops an empty statement list and its heading', () => {
    const lines = resolveLines(BLOCK, VALUES, FIELDS);
    expect(lines.map((l) => l.text)).not.toContain('【廃棄】');
    expect(lines).toHaveLength(2);
  });

  it('keeps the line and heading of an empty field that is not a statement list', () => {
    const lines = resolveLines('LOT No.\n{{batch}}', {}, FIELDS);
    expect(lines.map((l) => l.text)).toEqual(['LOT No.', '']);
  });

  it('keeps a heading over several lists while one of them has statements', () => {
    const content = '【安全対策】\n{{p_disposal}}\n{{p_prevention}}';
    const lines = resolveLines(content, VALUES, FIELDS);
    expect(lines.map((l) => l.text)).toEqual([
      '【安全対策】',
      '火気厳禁。\n容器を密閉しておくこと。',
    ]);
  });

  it('drops a heading when every list below it is empty', () => {
    const content = '【安全対策】\n{{p_disposal}}\n{{p_prevention}}';
    expect(resolveLines(content, {}, FIELDS)).toEqual([]);
  });

  it('keeps a fixed line above an empty statement list that is not a heading', () => {
    const lines = resolveLines('火気厳禁\n{{p_disposal}}', {}, FIELDS);
    expect(lines.map((l) => l.text)).toEqual(['火気厳禁']);
  });
});

describe('running lists on', () => {
  const tightField: Field = {
    ...statements('p_prevention'),
    source: {
      type: 'sds',
      path: 'section2.p_statements',
      format: { joinWhenTight: '。' },
    },
  };

  it('joins a list one per line, or with joinWhenTight when tight', () => {
    const text = (tight: boolean) =>
      resolveLines('{{p_prevention}}', VALUES, [tightField], tight)[0]?.text;
    expect(text(false)).toBe('火気厳禁。\n容器を密閉しておくこと。');
    expect(text(true)).toBe('火気厳禁。容器を密閉しておくこと。');
  });

  it('keeps the space of a join after an item that ends with its mark', () => {
    const field: Field = {
      ...tightField,
      source: {
        ...tightField.source,
        format: { joinWhenTight: '. ' },
      } as Field['source'],
    };
    const values: LabelValues['values'] = {
      p_prevention: {
        statements: [
          { text: 'Keep cool.' },
          { text: '' },
          { text: 'Wear gloves' },
          { text: 'Rinse' },
        ],
      },
    };
    expect(
      resolveLines('{{p_prevention}}', values, [field], true)[0]?.text
    ).toBe('Keep cool. Wear gloves. Rinse');
  });

  it('lets a run-on list break across columns, one statement per line not', () => {
    const element = {
      id: 'h',
      type: 'text',
      x: 0,
      y: 0,
      w: 50,
      h: 20,
      columns: 2,
      content: '{{p_prevention}}',
      style: { fontSizePt: 8 },
    } as TextElement;
    const blocks = (tight: boolean) =>
      textBlocks(
        element,
        resolveLines(element.content, VALUES, [tightField], tight)
      )?.map((b) => b.style.breakInside);
    expect(blocks(false)).toEqual(['avoid', 'avoid']);
    expect(blocks(true)).toEqual([undefined]);
  });

  it('knows which content can run on', () => {
    expect(canRunOn('注意\n{{p_prevention}}', [tightField])).toBe(true);
    expect(canRunOn('{{p_prevention}}', FIELDS)).toBe(false);
  });
});

describe('textBlocks', () => {
  const element = (style: TextElement['style']): TextElement => ({
    id: 't',
    type: 'text',
    x: 0,
    y: 0,
    w: 50,
    h: 50,
    content: BLOCK,
    style,
  });

  it('lets text flow as one when there are no columns and no indent', () => {
    const lines = resolveLines(BLOCK, VALUES, FIELDS);
    expect(textBlocks(element({ fontSizePt: 10 }), lines)).toBeNull();
  });

  it('indents every line of a field value, not the headings', () => {
    const lines = resolveLines(BLOCK, VALUES, FIELDS);
    const blocks = textBlocks(
      element({ fontSizePt: 10, valueIndentMm: 3 }),
      lines
    );
    expect(blocks?.map((b) => [b.text, b.style.paddingLeft])).toEqual([
      ['【安全対策】', undefined],
      ['火気厳禁。', '3mm'],
      ['容器を密閉しておくこと。', '3mm'],
    ]);
  });

  it('draws no block for an empty field value, but keeps blank fixed lines', () => {
    const lines = resolveLines('LOT No.\n{{batch}}\n\nend', {}, FIELDS);
    const blocks = textBlocks(
      element({ fontSizePt: 10, valueIndentMm: 3 }),
      lines
    );
    expect(blocks?.map((b) => b.text)).toEqual(['LOT No.', '\u200b', 'end']);
  });

  it('gives a blank line in columns one line of height, like text that flows', () => {
    const blocks = textBlocks(
      { ...element({ fontSizePt: 10 }), columns: 2 },
      resolveLines('a\n\nb', {}, FIELDS)
    );
    expect(blocks?.map((b) => b.text)).toEqual(['a', '\u200b', 'b']);
  });
});
