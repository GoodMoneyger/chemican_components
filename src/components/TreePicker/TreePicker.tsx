import React from 'react';
import { IconChevronRight, IconSearch } from '@tabler/icons-react';

import { cn } from '../../lib/utils';

export interface TreePickerItem {
  /** Unique in the whole tree. Passed to `onSelect`. */
  value: string;
  /** Shown on the row, and what the search looks through. */
  label: string;
  /** This row cannot be picked. The rows below it still can. */
  disabled?: boolean;
  /** Shown at the end of the row, e.g. why it is disabled. */
  note?: React.ReactNode;
  children?: TreePickerItem[];
}

export interface TreePickerProps extends Omit<
  React.ComponentPropsWithoutRef<'div'>,
  'children' | 'onSelect'
> {
  items: TreePickerItem[];
  /** Called when a row is clicked or Enter is pressed on it. */
  onSelect: (value: string) => void;
  /** Also the accessible name of the search field and the tree. */
  searchPlaceholder?: string;
  /** Shown when nothing matches the search, or when there are no items. */
  emptyMessage?: React.ReactNode;
}

interface Row {
  item: TreePickerItem;
  depth: number;
  parent: TreePickerItem | undefined;
  /** Undefined when there is nothing to open. */
  isOpen: boolean | undefined;
}

/** The rows of the tree, without those inside a collapsed one. */
const treeRows = (
  items: TreePickerItem[],
  collapsed: ReadonlySet<string>,
  depth = 0,
  parent?: TreePickerItem
): Row[] =>
  items.flatMap((item) => {
    const children = item.children ?? [];
    const isOpen = children.length > 0 ? !collapsed.has(item.value) : undefined;
    return [
      { item, depth, parent, isOpen },
      ...(isOpen ? treeRows(children, collapsed, depth + 1, item) : []),
    ];
  });

/** Every match in the tree as a flat list. */
const searchRows = (items: TreePickerItem[], query: string): Row[] =>
  treeRows(items, new Set())
    .filter(({ item }) => item.label.toLowerCase().includes(query))
    .map((row) => ({ ...row, depth: 0, isOpen: undefined }));

/**
 * Search field and tree to pick one item from, meant for the inside of a
 * popover. It draws the frame itself, so the popover should have none.
 *
 * Every level can be picked, and only the arrow opens and closes one. A search
 * lists the matches flat, each after the name of its parent.
 *
 * ArrowDown moves from the search field into the tree. There, the up and down
 * arrows move between rows, the right and left ones open and close them, and
 * Enter picks one.
 */
export const TreePicker = React.forwardRef<HTMLDivElement, TreePickerProps>(
  (
    {
      items,
      onSelect,
      searchPlaceholder = '検索',
      emptyMessage = '該当する項目がありません',
      className,
      ...props
    },
    ref
  ) => {
    const [search, setSearch] = React.useState('');
    const [collapsed, setCollapsed] = React.useState<ReadonlySet<string>>(
      new Set()
    );
    const [focusedValue, setFocusedValue] = React.useState<string>();
    const inputRef = React.useRef<HTMLInputElement>(null);
    const treeRef = React.useRef<HTMLDivElement>(null);

    const query = search.trim().toLowerCase();
    const rows = React.useMemo(
      () => (query ? searchRows(items, query) : treeRows(items, collapsed)),
      [items, query, collapsed]
    );
    // The tree is a single tab stop: the row focused last, or the first one.
    const tabStop =
      rows.find(({ item }) => item.value === focusedValue) ?? rows[0];

    const setOpen = (value: string, open: boolean) => {
      const next = new Set(collapsed);
      if (open) next.delete(value);
      else next.add(value);
      setCollapsed(next);
    };

    const select = (item: TreePickerItem) => {
      if (!item.disabled) onSelect(item.value);
    };

    const focusRow = (index: number) => {
      const row = treeRef.current?.children[index];
      if (row instanceof HTMLElement) row.focus();
    };

    const handleInputKeyDown = (event: React.KeyboardEvent) => {
      // While an IME is converting, the arrow keys choose a candidate.
      if (event.key !== 'ArrowDown' || event.nativeEvent.isComposing) return;
      event.preventDefault();
      focusRow(0);
    };

    const handleRowKeyDown = (
      event: React.KeyboardEvent,
      { item, parent, isOpen }: Row,
      index: number
    ) => {
      switch (event.key) {
        case 'ArrowDown':
          focusRow(index + 1);
          break;
        case 'ArrowUp':
          if (index === 0) inputRef.current?.focus();
          else focusRow(index - 1);
          break;
        case 'ArrowRight':
          if (isOpen) focusRow(index + 1);
          else if (isOpen === false) setOpen(item.value, true);
          break;
        case 'ArrowLeft':
          if (isOpen) setOpen(item.value, false);
          else focusRow(rows.findIndex((row) => row.item === parent));
          break;
        case 'Home':
          focusRow(0);
          break;
        case 'End':
          focusRow(rows.length - 1);
          break;
        case 'Enter':
        case ' ':
          select(item);
          break;
        default:
          return;
      }
      event.preventDefault();
    };

    return (
      <div
        ref={ref}
        className={cn(
          // Inside a Radix popover, no taller than the room it has.
          `border-divider-default bg-surface-primary shadow-overlay text-md
          text-body-primary rounded-sm flex
          max-h-[min(70vh,var(--radix-popover-content-available-height,70vh))]
          w-[280px] flex-col border`,
          className
        )}
        {...props}
      >
        <div className="border-divider-default px-xs py-sm shrink-0 border-b">
          <div
            className="border-interactive-default
              focus-within:border-interactive-hover
              focus-within:ring-interactive-focused gap-xxs px-sm rounded-sm
              flex items-center border focus-within:ring-4"
          >
            <IconSearch size={18} className="text-body-secondary shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              autoComplete="off"
              className="h-9 placeholder:text-body-disabled min-w-0 flex-1
                bg-transparent outline-none"
            />
          </div>
        </div>

        {rows.length === 0 ? (
          <div role="status" className="text-body-secondary p-sm">
            {emptyMessage}
          </div>
        ) : (
          <div
            ref={treeRef}
            role="tree"
            aria-label={searchPlaceholder}
            className="pt-xs pb-xxs min-h-0 flex-1 overflow-y-auto"
          >
            {rows.map((row, index) => {
              const { item, depth, parent, isOpen } = row;
              return (
                <div
                  key={item.value}
                  role="treeitem"
                  aria-level={depth + 1}
                  aria-expanded={isOpen}
                  aria-disabled={item.disabled || undefined}
                  tabIndex={row === tabStop ? 0 : -1}
                  onFocus={() => setFocusedValue(item.value)}
                  onClick={() => select(item)}
                  onKeyDown={(event) => handleRowKeyDown(event, row, index)}
                  className={cn(
                    `min-h-9 pr-sm hover:bg-interactive-neutral-hover
                      focus-visible:bg-interactive-neutral-hover
                      focus-visible:ring-interactive-focused flex cursor-pointer
                      items-center outline-none select-none focus-visible:ring-4
                      focus-visible:ring-inset`,
                    query && 'pl-sm',
                    item.disabled && 'text-body-disabled cursor-not-allowed'
                  )}
                  style={query ? undefined : { paddingLeft: `${depth}rem` }}
                >
                  {!query && (
                    <span
                      aria-hidden
                      className={cn(
                        `group/arrow text-body-secondary pl-xs pr-xxs flex
                          shrink-0 items-center self-stretch`,
                        isOpen !== undefined &&
                          'hover:text-body-primary cursor-pointer'
                      )}
                      onClick={(event) => {
                        if (isOpen === undefined) return;
                        event.stopPropagation();
                        setOpen(item.value, !isOpen);
                      }}
                    >
                      <span
                        className={cn(
                          `size-5 flex items-center justify-center
                            rounded-[2px]`,
                          isOpen !== undefined &&
                            'group-hover/arrow:bg-interactive-neutral-active'
                        )}
                      >
                        {isOpen !== undefined && (
                          <IconChevronRight
                            size={16}
                            className={cn(
                              'transition-transform',
                              isOpen && 'rotate-90'
                            )}
                          />
                        )}
                      </span>
                    </span>
                  )}
                  <span className="py-xxs min-w-0 flex-1 wrap-anywhere">
                    {query && parent && (
                      <span className="text-body-secondary text-sm">
                        {`${parent.label} / `}
                      </span>
                    )}
                    {item.label}
                  </span>
                  {item.note != null && (
                    <span
                      className="text-body-secondary text-sm pl-xxs shrink-0"
                    >
                      {item.note}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }
);

TreePicker.displayName = 'TreePicker';
