// @vitest-environment jsdom
import { act, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Tab, TabBar } from './TabBar';

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

// jsdom has neither; TabBar measures its tabs and checks the pointer type.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
window.matchMedia ??= (query: string) =>
  ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }) as unknown as MediaQueryList;

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

const render = (ui: ReactNode) => act(() => root.render(ui));

const tabs = () => Array.from(container.querySelectorAll('[role="tab"]'));

describe('Tab subLabel', () => {
  it('shows the sub label above the label', () => {
    render(
      <TabBar defaultValue="a">
        <Tab value="a" subLabel="大阪製作所">
          製造部
        </Tab>
      </TabBar>
    );

    const lines = tabs()[0]!.querySelectorAll('span > span');
    expect(Array.from(lines, (line) => line.textContent)).toEqual([
      '大阪製作所',
      '製造部',
    ]);
  });

  it('keeps an empty first line on tabs without one once any tab has it', () => {
    render(
      <TabBar defaultValue="all">
        <Tab value="all">全体</Tab>
        <Tab value="a" subLabel="大阪製作所">
          製造部
        </Tab>
      </TabBar>
    );

    const lines = tabs()[0]!.querySelectorAll('span > span');
    expect(Array.from(lines, (line) => line.textContent)).toEqual([
      '\u00a0',
      '全体',
    ]);
  });

  it('renders single-line tabs when no tab has one', () => {
    render(
      <TabBar defaultValue="a">
        <Tab value="a">タブ1</Tab>
        <Tab value="b">タブ2</Tab>
      </TabBar>
    );

    expect(tabs().map((tab) => tab.innerHTML)).toEqual(['タブ1', 'タブ2']);
  });
});
