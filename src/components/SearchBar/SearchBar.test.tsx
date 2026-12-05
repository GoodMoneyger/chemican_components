// @vitest-environment jsdom
import { act, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { TagInput } from '../TextField/TagInput';
import { TooltipProvider } from '../Tooltip';

import { SearchBar } from './SearchBar';

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

// jsdom has no ResizeObserver; the keyword chips use it to detect truncation.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

const splitLines = (text: string) => text.split(/[\r\n\t]+/);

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

const render = (ui: ReactNode) =>
  act(() => root.render(<TooltipProvider>{ui}</TooltipProvider>));

const paste = (text: string) => {
  const input = container.querySelector('input')!;
  const event = new Event('paste', { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'clipboardData', {
    value: { getData: () => text },
  });
  act(() => {
    input.dispatchEvent(event);
  });
  return event;
};

// The paste examples from the search improvement spec, as copied from Excel.
const specCases = [
  {
    name: 'a column (lines)',
    text: '75-09-2\n67-64-1\n71-43-2\n108-88-3\n141-78-6\n',
    expected: ['75-09-2', '67-64-1', '71-43-2', '108-88-3', '141-78-6'],
  },
  {
    name: 'a row (tabs)',
    text: '75-09-2\t67-64-1\t71-43-2\n',
    expected: ['75-09-2', '67-64-1', '71-43-2'],
  },
];

describe.each([
  {
    component: 'SearchBar',
    renderWith: (onAdd: (values: string[]) => void) =>
      render(
        <SearchBar
          onSearch={onAdd}
          searchOnKeywordAdd
          splitPastedText={splitLines}
        />
      ),
  },
  {
    component: 'TagInput',
    renderWith: (onAdd: (values: string[]) => void) =>
      render(
        <TagInput value={[]} onChange={onAdd} splitPastedText={splitLines} />
      ),
  },
])('$component with the spec paste examples', ({ renderWith }) => {
  it.each(specCases)('splits $name', ({ text, expected }) => {
    const onAdd = vi.fn();
    renderWith(onAdd);

    expect(paste(text).defaultPrevented).toBe(true);
    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith(expected);
  });

  it('keeps 1,2-ジクロロエタン whole', () => {
    const onAdd = vi.fn();
    renderWith(onAdd);

    expect(paste('1,2-ジクロロエタン\n').defaultPrevented).toBe(false);
    expect(onAdd).not.toHaveBeenCalled();
  });
});

describe('SearchBar splitPastedText', () => {
  it('adds every pasted line as a keyword', () => {
    const onSearch = vi.fn();
    render(
      <SearchBar
        initialKeywords={['アセトン']}
        onSearch={onSearch}
        searchOnKeywordAdd
        splitPastedText={splitLines}
      />
    );

    const event = paste('75-09-2\n67-64-1\r\n\n71-43-2\t108-88-3\n');

    expect(event.defaultPrevented).toBe(true);
    expect(onSearch).toHaveBeenCalledWith([
      'アセトン',
      '75-09-2',
      '67-64-1',
      '71-43-2',
      '108-88-3',
    ]);
  });

  it('pastes as usual when the text makes one keyword', () => {
    const onSearch = vi.fn();
    render(
      <SearchBar
        onSearch={onSearch}
        searchOnKeywordAdd
        splitPastedText={splitLines}
      />
    );

    expect(paste('1,2-ジクロロエタン').defaultPrevented).toBe(false);
    expect(onSearch).not.toHaveBeenCalled();
  });

  it('pastes as usual without splitPastedText', () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} searchOnKeywordAdd />);

    expect(paste('a\nb').defaultPrevented).toBe(false);
    expect(onSearch).not.toHaveBeenCalled();
  });
});

describe('SearchBar maxKeywords', () => {
  const pressEnter = () => {
    act(() => {
      container
        .querySelector('input')!
        .dispatchEvent(
          new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })
        );
    });
  };

  it('drops pasted keywords past the limit', () => {
    const onSearch = vi.fn();
    render(
      <SearchBar
        initialKeywords={['a']}
        onSearch={onSearch}
        searchOnKeywordAdd
        splitPastedText={splitLines}
        maxKeywords={3}
      />
    );

    paste('b\nc\nd\ne');

    expect(onSearch).toHaveBeenCalledWith(['a', 'b', 'c']);
  });

  it('adds no keyword on Enter once the limit is reached', () => {
    const onSearch = vi.fn();
    render(
      <SearchBar
        value="c"
        initialKeywords={['a', 'b']}
        onSearch={onSearch}
        searchOnKeywordAdd
        maxKeywords={2}
      />
    );

    pressEnter();

    expect(onSearch).toHaveBeenCalledWith(['a', 'b']);
  });

  it('keeps only the first initialKeywords', () => {
    const onSearch = vi.fn();
    render(
      <SearchBar
        value="d"
        initialKeywords={['a', 'b', 'c']}
        onSearch={onSearch}
        searchOnKeywordAdd
        maxKeywords={2}
      />
    );

    pressEnter();

    expect(onSearch).toHaveBeenCalledWith(['a', 'b']);
  });

  it('keeps every keyword without maxKeywords', () => {
    const onSearch = vi.fn();
    render(
      <SearchBar
        value="d"
        initialKeywords={['a', 'b', 'c']}
        onSearch={onSearch}
        searchOnKeywordAdd
      />
    );

    pressEnter();

    expect(onSearch).toHaveBeenCalledWith(['a', 'b', 'c', 'd']);
  });
});

describe('TagInput splitPastedText', () => {
  it('adds every pasted line as a tag in one change', () => {
    const onChange = vi.fn();
    render(
      <TagInput
        value={['67-64-1']}
        onChange={onChange}
        allowDuplicates={false}
        maxTags={4}
        splitPastedText={splitLines}
      />
    );

    const event = paste('75-09-2\n67-64-1\n75-09-2\n71-43-2\n108-88-3');

    expect(event.defaultPrevented).toBe(true);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith([
      '67-64-1',
      '75-09-2',
      '71-43-2',
      '108-88-3',
    ]);
  });

  it('pastes as usual when the text makes one tag', () => {
    const onChange = vi.fn();
    render(
      <TagInput value={[]} onChange={onChange} splitPastedText={splitLines} />
    );

    expect(paste('1,2-ジクロロエタン').defaultPrevented).toBe(false);
    expect(onChange).not.toHaveBeenCalled();
  });
});
