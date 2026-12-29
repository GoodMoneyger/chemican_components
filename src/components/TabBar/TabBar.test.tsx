// @vitest-environment jsdom
import { act, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { TooltipProvider } from '../Tooltip';

import { Tab, TabBar, TabBarAddButton } from './TabBar';

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

// jsdom has neither. dnd-kit reads ResizeObserver as soon as it is imported.
vi.hoisted(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  Element.prototype.scrollIntoView ??= () => {};
  window.matchMedia ??= (query: string) =>
    ({
      matches: false,
      media: query,
      addEventListener() {},
      removeEventListener() {},
    }) as unknown as MediaQueryList;
});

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

describe('TabBar overflowMode', () => {
  const sevenTabs = (overflowMode?: 'menu' | 'scroll') => (
    <TabBar defaultValue="t1" {...(overflowMode && { overflowMode })}>
      {[1, 2, 3, 4, 5, 6, 7].map((n) => (
        <Tab key={n} value={`t${n}`}>
          {`タブ${n}`}
        </Tab>
      ))}
    </TabBar>
  );

  // jsdom lays nothing out, so each tab is 100px wide in a 250px bar.
  const withLayout = (pointerFine: boolean, run: () => void) => {
    const matchMedia = window.matchMedia;
    const offsetWidth = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      'offsetWidth'
    );
    const clientWidth = Object.getOwnPropertyDescriptor(
      Element.prototype,
      'clientWidth'
    );
    window.matchMedia = (query: string) =>
      ({
        matches: pointerFine,
        media: query,
        addEventListener() {},
        removeEventListener() {},
      }) as unknown as MediaQueryList;
    Object.defineProperty(HTMLElement.prototype, 'offsetWidth', {
      configurable: true,
      get() {
        return 100;
      },
    });
    Object.defineProperty(Element.prototype, 'clientWidth', {
      configurable: true,
      get() {
        return 250;
      },
    });
    try {
      run();
    } finally {
      window.matchMedia = matchMedia;
      Object.defineProperty(HTMLElement.prototype, 'offsetWidth', offsetWidth!);
      Object.defineProperty(Element.prototype, 'clientWidth', clientWidth!);
    }
  };

  const hiddenTabs = () =>
    tabs().filter((tab) => tab.classList.contains('hidden'));

  it('collapses tabs that do not fit into a menu by default', () => {
    withLayout(true, () => {
      render(sevenTabs());
      expect(hiddenTabs().length).toBeGreaterThan(0);
    });
  });

  it('keeps every tab in the bar with scroll', () => {
    withLayout(true, () => {
      render(sevenTabs('scroll'));
      expect(hiddenTabs()).toEqual([]);
      expect(container.textContent).not.toContain('more');
    });
  });
});

describe('Tab tooltip', () => {
  const tooltipText = () =>
    document.querySelector('[role="tooltip"]')?.textContent;

  beforeEach(() =>
    render(
      <TooltipProvider>
        <TabBar defaultValue="a">
          <Tab value="a" tooltip="大阪製作所 / 製造部">
            製造部
          </Tab>
          <Tab value="all">全体</Tab>
        </TabBar>
      </TooltipProvider>
    )
  );

  it('shows only on a tab that has one', () => {
    act(() => (tabs()[1] as HTMLElement).focus());
    expect(tooltipText()).toBeUndefined();

    act(() => (tabs()[0] as HTMLElement).focus());
    expect(tooltipText()).toBe('大阪製作所 / 製造部');
  });

  it('keeps the selected state of the tab, open or closed', () => {
    expect(tabs()[0]!.getAttribute('data-state')).toBe('active');

    act(() => (tabs()[0] as HTMLElement).focus());
    expect(tabs()[0]!.getAttribute('data-state')).toBe('active');
  });
});

describe('TabBar addButton', () => {
  const bar = (overflowMode: 'menu' | 'scroll', hasAddButton = true) => (
    <TooltipProvider>
      <TabBar
        defaultValue="a"
        overflowMode={overflowMode}
        addButton={hasAddButton && <TabBarAddButton label="ビューを追加" />}
      >
        <Tab value="a">タブ1</Tab>
        <Tab value="b">タブ2</Tab>
      </TabBar>
    </TooltipProvider>
  );
  const addButton = () =>
    container.querySelector<HTMLElement>('button[aria-label="ビューを追加"]');

  it('comes after the last tab', () => {
    render(bar('scroll'));
    expect(
      tabs()[1]!.compareDocumentPosition(addButton()!) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
  });

  it('leaves no empty space when it is left out', () => {
    render(bar('scroll', false));
    expect(container.querySelector('[role="tablist"]')!.children).toHaveLength(
      2
    );
  });

  it('is not shown in menu mode', () => {
    render(bar('menu'));
    expect(addButton()).toBeNull();
  });

  it('shows its tooltip when tabbed to, not when focus is handed back', () => {
    const tooltip = () => document.querySelector('[role="tooltip"]');
    render(bar('scroll'));

    act(() => addButton()!.focus());
    expect(tooltip()).toBeNull();

    act(() => (tabs()[1] as HTMLElement).focus());
    act(() => addButton()!.focus());
    expect(tooltip()?.textContent).toBe('ビューを追加');
  });
});

describe('Tab onClose', () => {
  const onClose = vi.fn();
  const onValueChange = vi.fn();
  const closeButtons = () =>
    container.querySelectorAll<HTMLElement>(
      'button[aria-label="製造部を閉じる"]'
    );
  const press = (index: number, key: string) =>
    act(() => {
      tabs()[index]!.dispatchEvent(
        new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
      );
    });

  beforeEach(() => {
    vi.clearAllMocks();
    render(
      <TabBar value="all" onValueChange={onValueChange}>
        <Tab value="all">全体</Tab>
        <Tab value="a" onClose={onClose} closeAriaLabel="製造部を閉じる">
          製造部
        </Tab>
      </TabBar>
    );
  });

  it('adds a close button only to a tab that has it', () => {
    expect(container.querySelectorAll('button:not([role="tab"])')).toHaveLength(
      1
    );
    expect(closeButtons()).toHaveLength(1);
  });

  it('closes without selecting the tab', () => {
    act(() => {
      closeButtons()[0]!.dispatchEvent(
        new MouseEvent('mousedown', { bubbles: true })
      );
      closeButtons()[0]!.click();
    });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('closes with the Delete key', () => {
    press(0, 'Delete');
    press(1, 'a');
    expect(onClose).not.toHaveBeenCalled();

    press(1, 'Delete');
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe('TabBar onReorder', () => {
  const onReorder = vi.fn();
  const bar = (reorderable = true) => (
    <TabBar
      defaultValue="a"
      overflowMode="scroll"
      {...(reorderable && { onReorder })}
    >
      <Tab value="all" fixed>
        全体
      </Tab>
      <Tab value="a">製造部</Tab>
      <Tab value="b">営業</Tab>
    </TabBar>
  );
  const press = (index: number, key: string, shiftKey = true) =>
    act(() => {
      tabs()[index]!.dispatchEvent(
        new KeyboardEvent('keydown', {
          key,
          shiftKey,
          bubbles: true,
          cancelable: true,
        })
      );
    });

  beforeEach(() => onReorder.mockClear());

  it('moves a tab one place with Shift + arrow keys', () => {
    render(bar());
    press(1, 'ArrowRight');
    expect(onReorder).toHaveBeenLastCalledWith(['all', 'b', 'a']);
    press(2, 'ArrowLeft');
    expect(onReorder).toHaveBeenCalledTimes(2);
  });

  it('does not move past an end, past a fixed tab, or a fixed tab itself', () => {
    render(bar());
    press(2, 'ArrowRight');
    press(1, 'ArrowLeft');
    press(0, 'ArrowRight');
    press(1, 'ArrowRight', false);
    expect(onReorder).not.toHaveBeenCalled();
  });

  it('does nothing without onReorder', () => {
    render(bar(false));
    press(1, 'ArrowRight');
    expect(onReorder).not.toHaveBeenCalled();
  });

  it('selects a tab on click, not when it is pressed to drag it', () => {
    const onValueChange = vi.fn();
    render(
      <TabBar
        value="a"
        overflowMode="scroll"
        onReorder={onReorder}
        onValueChange={onValueChange}
      >
        <Tab value="a">製造部</Tab>
        <Tab value="b">営業</Tab>
      </TabBar>
    );
    const fire = (type: string) =>
      act(() => {
        tabs()[1]!.dispatchEvent(
          new MouseEvent(type, { bubbles: true, cancelable: true, button: 0 })
        );
      });

    fire('mousedown');
    expect(onValueChange).not.toHaveBeenCalled();
    expect(document.activeElement).not.toBe(tabs()[1]);

    fire('click');
    expect(onValueChange).toHaveBeenLastCalledWith('b');
    expect(document.activeElement).toBe(tabs()[1]);
  });

  it('does not announce the tabs as draggable or disabled', async () => {
    render(bar());
    await act(() => new Promise((resolve) => setTimeout(resolve, 50)));
    tabs().forEach((tab) => {
      expect(tab.hasAttribute('aria-roledescription')).toBe(false);
      expect(tab.hasAttribute('aria-disabled')).toBe(false);
      expect(tab.parentElement!.hasAttribute('tabindex')).toBe(false);
    });
  });
});

describe('Tab disabled with asChild', () => {
  it('does not take focus when pressed', () => {
    render(
      <TabBar value="a">
        <Tab value="a">概要</Tab>
        <Tab value="b" asChild disabled>
          <span>リスク評価</span>
        </Tab>
      </TabBar>
    );
    act(() => {
      tabs()[1]!.dispatchEvent(
        new MouseEvent('mousedown', { bubbles: true, cancelable: true })
      );
    });
    expect(document.activeElement).not.toBe(tabs()[1]);
  });
});

describe('TabBar scrolling to the active tab', () => {
  afterEach(() => vi.restoreAllMocks());

  it('does not scroll back when another tab is moved or closed', () => {
    const observe = vi.spyOn(globalThis.ResizeObserver.prototype, 'observe');
    const bar = (values: string[], active = 'a') => (
      <TabBar value={active} overflowMode="scroll">
        {values.map((value) => (
          <Tab key={value} value={value}>
            {value}
          </Tab>
        ))}
      </TabBar>
    );
    // Observing a tab is what scrolls to the active one.
    const observedTabs = () =>
      observe.mock.calls.filter(
        ([element]) => element.getAttribute('role') === 'tab'
      ).length;

    render(bar(['a', 'b', 'c']));
    observe.mockClear();
    render(bar(['a', 'c', 'b']));
    render(bar(['a', 'c']));
    expect(observedTabs()).toBe(0);
    render(bar(['a', 'c'], 'c'));
    expect(observedTabs()).toBe(2);
  });
});
