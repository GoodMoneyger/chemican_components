// @vitest-environment jsdom
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { TreePicker } from './TreePicker';

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const items = [
  {
    value: 'osaka',
    label: '大阪製作所',
    disabled: true,
    note: '追加済み',
    children: [
      { value: 'osaka-manufacturing', label: '製造部' },
      { value: 'osaka-qa', label: 'QA' },
    ],
  },
  { value: 'sales', label: '営業' },
];

const onSelect = vi.fn();
let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  onSelect.mockClear();
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(<TreePicker items={items} onSelect={onSelect} />));
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

const input = () => container.querySelector('input')!;
const rows = () =>
  Array.from(container.querySelectorAll<HTMLElement>('[role="treeitem"]'));
const texts = () => rows().map((row) => row.textContent);
const arrow = (index: number) =>
  rows()[index]!.querySelector<HTMLElement>('[aria-hidden]')!;

const search = (value: string) =>
  act(() => {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value'
    )!.set!.call(input(), value);
    input().dispatchEvent(new Event('input', { bubbles: true }));
  });

const press = (key: string, init: KeyboardEventInit = {}) =>
  act(() => {
    document.activeElement!.dispatchEvent(
      new KeyboardEvent('keydown', {
        key,
        bubbles: true,
        cancelable: true,
        ...init,
      })
    );
  });

describe('TreePicker', () => {
  it('starts with every level open', () => {
    expect(texts()).toEqual(['大阪製作所追加済み', '製造部', 'QA', '営業']);
    expect(rows().map((row) => row.getAttribute('aria-level'))).toEqual([
      '1',
      '2',
      '2',
      '1',
    ]);
  });

  it('opens and closes with the arrow, without picking', () => {
    act(() => arrow(0).click());
    expect(texts()).toEqual(['大阪製作所追加済み', '営業']);
    act(() => arrow(0).click());
    expect(rows()).toHaveLength(4);
    expect(onSelect).not.toHaveBeenCalled();
  });

  it('disables a row but not the ones below it', () => {
    act(() => rows()[0]!.click());
    expect(onSelect).not.toHaveBeenCalled();
    act(() => rows()[1]!.click());
    expect(onSelect).toHaveBeenCalledExactlyOnceWith('osaka-manufacturing');
  });

  it('lists matches flat after their parent, also from a closed level', () => {
    act(() => arrow(0).click());
    search(' qa ');
    expect(texts()).toEqual(['大阪製作所 / QA']);
    search('大阪');
    expect(texts()).toEqual(['大阪製作所追加済み']);
    search('');
    expect(texts()).toEqual(['大阪製作所追加済み', '営業']);
  });

  it('says when nothing matches', () => {
    search('経理');
    expect(rows()).toHaveLength(0);
    expect(container.querySelector('[role="status"]')!.textContent).toBe(
      '該当する項目がありません'
    );
  });

  it('can be used with the keyboard alone', () => {
    act(() => input().focus());
    press('ArrowDown', { isComposing: true });
    expect(document.activeElement).toBe(input());

    press('ArrowDown');
    expect(document.activeElement).toBe(rows()[0]);
    press('Enter');
    expect(onSelect).not.toHaveBeenCalled();

    press('ArrowLeft');
    expect(rows()).toHaveLength(2);
    press('ArrowRight');
    expect(rows()).toHaveLength(4);
    press('ArrowRight');
    expect(document.activeElement).toBe(rows()[1]);
    press('Enter');
    expect(onSelect).toHaveBeenCalledExactlyOnceWith('osaka-manufacturing');

    press('ArrowLeft');
    expect(document.activeElement).toBe(rows()[0]);
    press('ArrowUp');
    expect(document.activeElement).toBe(input());
  });

  it('keeps one row in the tab order', () => {
    const tabStops = () => rows().filter((row) => row.tabIndex === 0);
    expect(tabStops()).toEqual([rows()[0]]);
    act(() => rows()[3]!.focus());
    expect(tabStops()).toEqual([rows()[3]]);
    search('製造');
    expect(tabStops()).toEqual([rows()[0]]);
  });
});
