import React from 'react';
import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';
import { arrayMove } from '@dnd-kit/helpers';
import { Tabs as RadixTabs } from 'radix-ui';
import { IconDotsVertical, IconPlus, IconX } from '@tabler/icons-react';

import { cn } from '../../lib/utils';
import { useHorizontalScrollEdges } from '../../lib/hooks';
import { ScrollEdgeShadows } from '../../lib/components/ScrollEdgeShadows';
import { Button, type ButtonProps } from '../Button';
import {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
} from '../DropdownMenu';
import { Tooltip } from '../Tooltip';

import {
  SortableTab,
  SortableTabsProvider,
  type TabSortable,
} from './SortableTab';

// TabBar container variants
const tabBarVariants = cva('inline-flex', {
  variants: {
    size: {
      normal: 'h-12 max-md:h-10',
      small: 'h-10',
    },
  },
  defaultVariants: {
    size: 'normal',
  },
});

// Individual Tab variants
const tabVariants = cva(
  `text-body-primary border-divider-default data-[state=active]:font-bold
  disabled:text-interactive-disabled after:left-0 after:h-0
  disabled:hover:after:h-0 hover:after:bg-shape-interactive-primary-default
  data-[state=active]:text-interactive-primary-default
  data-[state=active]:after:bg-shape-interactive-primary-selected relative
  inline-flex cursor-pointer items-center justify-center border-b leading-[100%]
  tracking-[0] whitespace-nowrap transition-colors after:absolute
  after:bottom-[-1px] after:w-full after:transition-all after:content-['']
  hover:after:h-[2px] disabled:cursor-not-allowed
  data-[state=active]:after:h-[2px]`,
  {
    variants: {
      size: {
        normal: 'p-md h-12 text-lg max-md:p-sm max-md:h-9.5 max-md:text-md',
        small: 'p-sm h-9.5 text-md',
      },
    },
    defaultVariants: {
      size: 'normal',
    },
  }
);

// More button variants
const moreButtonVariants = cva(
  `text-body-primary border-divider-default hover:text-interactive-primary-hover
  relative inline-flex cursor-pointer items-center justify-center border-b
  leading-[100%] tracking-[0] whitespace-nowrap transition-colors`,
  {
    variants: {
      size: {
        normal: 'p-md h-12 text-lg max-md:p-sm max-md:h-9.5 max-md:text-md',
        small: 'p-sm h-9.5 text-md',
      },
    },
    defaultVariants: {
      size: 'normal',
    },
  }
);

// A two-line tab grows past the fixed height, so it trades vertical padding
// for the second line.
const twoLineTabVariants = cva('max-md:h-auto h-auto', {
  variants: {
    size: {
      normal: 'py-xs max-md:py-xxs',
      small: 'py-xxs',
    },
  },
  defaultVariants: {
    size: 'normal',
  },
});

// Not `truncate`: it also clips the height, and with it letters such as "g".
const ellipsis = 'max-w-full overflow-x-clip text-ellipsis';

function useHasPointerFine() {
  const [hasFine, setHasFine] = React.useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches
  );

  React.useEffect(() => {
    const mql = window.matchMedia('(pointer: fine)');
    const onChange = () => setHasFine(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return hasFine;
}

function extractTabs(children: React.ReactNode) {
  const tabs: React.ReactElement<TabProps>[] = [];
  React.Children.forEach(children, (child) => {
    if (React.isValidElement<TabProps>(child) && child.type === Tab) {
      tabs.push(child);
    }
  });
  return tabs;
}

// TabBar Root Component
export interface TabBarProps
  extends
    React.ComponentPropsWithoutRef<typeof RadixTabs.Root>,
    VariantProps<typeof tabBarVariants> {
  /** Label for the overflow "more" button. Receives the count of hidden tabs. Defaults to `(count) => \`${count} more\`` */
  moreLabel?: (count: number) => React.ReactNode;
  /**
   * What to do with tabs that do not fit. `menu` (default) collapses them into
   * a "more" dropdown on mouse and trackpad, and scrolls on touch. `scroll`
   * always scrolls, so every tab stays in the bar.
   */
  overflowMode?: 'menu' | 'scroll';
  /**
   * Placed right after the last tab, usually a `TabBarAddButton`. Wrap it in a
   * popover or menu trigger to open anything on press. Leave it out to hide
   * the button, e.g. at a tab limit. Only shown with `overflowMode="scroll"`.
   */
  addButton?: React.ReactNode;
  /**
   * Lets tabs be reordered by dragging (long press on touch) or with
   * Shift + arrow keys. Called with every tab's `value` in the new order, which
   * the caller has to apply. Only with `overflowMode="scroll"`.
   */
  onReorder?: (values: string[]) => void;
}

/** Set by TabBar on each Tab it renders. */
interface InjectedTabProps {
  /** Keeps the second line's height when the tab has no `subLabel`, so labels line up. */
  reserveSubLabel?: boolean;
  sortable?: TabSortable;
}

export const TabBar = React.forwardRef<
  React.ElementRef<typeof RadixTabs.Root>,
  TabBarProps
>((allProps, ref) => {
  const {
    className,
    size,
    children,
    moreLabel,
    overflowMode,
    addButton,
    onReorder,
    ...props
  } = allProps;
  const effectiveSize = size ?? 'normal';
  const isScrollMode = overflowMode === 'scroll';
  // On touch devices, the tab bar scrolls horizontally instead of collapsing
  // into a dropdown. The dropdown is only shown on pointer: fine (mouse/trackpad).
  const useDropdown = useHasPointerFine() && !isScrollMode;

  const listRef = React.useRef<HTMLDivElement>(null);
  const moreRef = React.useRef<HTMLDivElement>(null);
  const tabRefs = React.useRef<Map<string, HTMLElement>>(new Map());
  // Overflow collapse: all tabs render in the DOM on mount so we can measure
  // their widths. After the first measurement, tabs that don't fit are set to
  // display:none and a "more" dropdown appears. A ResizeObserver recalculates
  // on container resize. Hidden tabs keep their cached width since offsetWidth
  // reports 0 for display:none elements.
  const tabWidths = React.useRef<Map<string, number>>(new Map());
  const {
    hasOverflow: isScrollable,
    startShadow,
    endShadow,
  } = useHorizontalScrollEdges(listRef);

  const tabs = React.useMemo(() => extractTabs(children), [children]);
  const hasSubLabel = tabs.some((tab) => tab.props.subLabel != null);

  const [visibleCount, setVisibleCount] = React.useState(tabs.length);
  const [measured, setMeasured] = React.useState(false);

  const calculateVisibleTabs = React.useCallback(() => {
    if (!useDropdown) {
      setVisibleCount(tabs.length);
      setMeasured(true);
      return;
    }

    const list = listRef.current;
    if (!list) return;

    // Snapshot widths from DOM — visible tabs update, hidden tabs keep cached value
    tabRefs.current.forEach((el, key) => {
      const w = el.offsetWidth;
      if (w > 0) tabWidths.current.set(key, w);
    });

    const containerWidth = list.clientWidth;
    const moreButton = moreRef.current;
    const moreButtonWidth = moreButton ? moreButton.offsetWidth + 8 : 80;

    // Check if all tabs fit without the more button
    let allTabsWidth = 0;
    for (const tab of tabs) {
      allTabsWidth += tabWidths.current.get(tab.props.value) ?? 0;
    }

    if (allTabsWidth <= containerWidth) {
      setVisibleCount(tabs.length);
      setMeasured(true);
      return;
    }

    // Not all fit — calculate how many fit alongside the more button
    let totalWidth = 0;
    let fitCount = 0;

    for (const tab of tabs) {
      const tabWidth = tabWidths.current.get(tab.props.value) ?? 0;
      if (totalWidth + tabWidth + moreButtonWidth <= containerWidth) {
        totalWidth += tabWidth;
        fitCount++;
      } else {
        break;
      }
    }

    setVisibleCount(Math.max(fitCount, 1));
    setMeasured(true);
  }, [tabs, useDropdown]);

  React.useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const observer = new ResizeObserver(() => {
      calculateVisibleTabs();
    });

    observer.observe(list);
    calculateVisibleTabs();

    return () => observer.disconnect();
  }, [calculateVisibleTabs]);

  const activeValue = props.value ?? props.defaultValue;
  const values = tabs.map((tab) => tab.props.value);
  // Scroll to the active tab again when this changes. With `scroll`, only when
  // that tab itself is added: moving or closing another one must not jump back.
  const scrollKey = isScrollMode
    ? String(values.includes(activeValue ?? ''))
    : values.join('\n');

  // A tab opened by tapping it is scrolled into view by the browser's focus
  // handling; one selected any other way (a deep link, a reload) is not.
  // Tabs widen once the web font loads, so scroll again whenever they resize.
  React.useEffect(() => {
    if (useDropdown) return;
    const list = listRef.current;
    if (!list) return;

    // Read from the DOM: an uncontrolled bar's activeValue is only its default.
    const scrollActiveTabIntoView = () => {
      const activeTab = list.querySelector('[role="tab"][data-state="active"]');
      if (!activeTab) return;
      const listRect = list.getBoundingClientRect();
      const tabRect = activeTab.getBoundingClientRect();
      if (tabRect.left < listRect.left) {
        list.scrollLeft += tabRect.left - listRect.left;
      } else if (tabRect.right > listRect.right) {
        list.scrollLeft += tabRect.right - listRect.right;
      }
    };
    const observer = new ResizeObserver((entries) => {
      // A removed tab reports a size of 0. That alone is no reason to scroll.
      if (entries.some(({ target }) => target.isConnected)) {
        scrollActiveTabIntoView();
      }
    });
    tabRefs.current.forEach((tab) => observer.observe(tab));

    return () => observer.disconnect();
  }, [activeValue, useDropdown, scrollKey]);

  const overflowTabs = tabs.slice(visibleCount);
  const hasOverflow = overflowTabs.length > 0;

  const activeInOverflow = overflowTabs.some(
    (tab) => tab.props.value === activeValue
  );

  const moveTab = (index: number, offset: 1 | -1) => {
    const neighbor = tabs[index + offset];
    if (!neighbor || neighbor.props.fixed) return;
    onReorder?.(arrayMove(values, index, index + offset));
  };

  const formatMoreLabel = moreLabel ?? ((count: number) => `${count} more`);

  const renderTab = (
    tab: React.ReactElement<TabProps & InjectedTabProps>,
    index: number
  ) => {
    const { value } = tab.props;
    const element = React.cloneElement(tab, {
      key: value,
      size: effectiveSize,
      ref: (el: HTMLElement | null) => {
        if (el) {
          tabRefs.current.set(value, el);
        } else {
          tabRefs.current.delete(value);
        }
      },
      className: cn(
        tab.props.className,
        measured && index >= visibleCount && 'hidden'
      ),
      reserveSubLabel: hasSubLabel,
    } as React.Attributes & Partial<TabProps & InjectedTabProps>);

    if (!isScrollMode) return element;
    return (
      <SortableTab
        key={value}
        value={value}
        index={index}
        disabled={!onReorder || Boolean(tab.props.fixed)}
        onMove={(offset) => moveTab(index, offset)}
      >
        {element}
      </SortableTab>
    );
  };

  const bar = (
    <RadixTabs.Root
      ref={ref}
      className={cn('relative w-full', className)}
      {...props}
    >
      <RadixTabs.List
        ref={listRef}
        className={cn(
          tabBarVariants({ size: effectiveSize }),
          'w-full',
          (hasSubLabel || isScrollMode) && 'max-md:h-auto h-auto',
          isScrollMode && 'overflow-x-auto overflow-y-hidden',
          !useDropdown &&
            !isScrollMode &&
            `[scrollbar-width:none] overflow-x-auto
            [&::-webkit-scrollbar]:hidden`
        )}
        role="tablist"
      >
        {tabs.map(renderTab)}

        {hasOverflow && measured && (
          <div ref={moreRef} className="inline-flex shrink-0">
            <Dropdown>
              <DropdownTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    moreButtonVariants({ size: effectiveSize }),
                    hasSubLabel && 'max-md:h-auto h-auto self-stretch',
                    activeInOverflow &&
                      'font-bold text-interactive-primary-default'
                  )}
                >
                  <IconDotsVertical
                    size={effectiveSize === 'small' ? 16 : 20}
                    className="mr-xxs"
                  />
                  {formatMoreLabel(overflowTabs.length)}
                </button>
              </DropdownTrigger>
              <DropdownContent align="end" size="sm">
                {overflowTabs.map((tab) => {
                  const { value, disabled, asChild, children } = tab.props;
                  const itemClassName = cn(
                    value === activeValue &&
                      'font-bold text-interactive-primary-default'
                  );

                  if (asChild && React.isValidElement(children)) {
                    return (
                      <DropdownItem
                        key={value}
                        disabled={disabled ?? false}
                        asChild
                        className={itemClassName}
                      >
                        {children}
                      </DropdownItem>
                    );
                  }

                  return (
                    <DropdownItem
                      key={value}
                      disabled={disabled ?? false}
                      onSelect={() => {
                        if (props.onValueChange) {
                          props.onValueChange(value);
                        }
                      }}
                      className={itemClassName}
                    >
                      {children}
                    </DropdownItem>
                  );
                })}
              </DropdownContent>
            </Dropdown>
          </div>
        )}

        {isScrollMode && addButton && (
          <div className="px-xs inline-flex shrink-0 items-center">
            {addButton}
          </div>
        )}
      </RadixTabs.List>
      {!useDropdown && isScrollable && (
        <ScrollEdgeShadows startShadow={startShadow} endShadow={endShadow} />
      )}
    </RadixTabs.Root>
  );

  if (!isScrollMode) return bar;

  return (
    <SortableTabsProvider values={values} onReorder={onReorder}>
      {bar}
    </SortableTabsProvider>
  );
});

TabBar.displayName = 'TabBar';

// Tooltip and Tabs both set `data-state` on the trigger. Drop the tooltip's, or
// it would replace the `active` that the selected style relies on.
const TabTrigger = React.forwardRef<
  React.ElementRef<typeof RadixTabs.Trigger>,
  React.ComponentPropsWithoutRef<typeof RadixTabs.Trigger> & {
    'data-state'?: string;
  }
>(({ 'data-state': _tooltipState, onMouseDown, ...props }, ref) => (
  <RadixTabs.Trigger
    ref={ref}
    {...props}
    onMouseDown={(event) => {
      onMouseDown?.(event);
      // Radix calls focus() here, which can show the focus ring for a mouse.
      if (props.disabled || event.defaultPrevented) return;
      if (event.button === 0 && !event.ctrlKey) {
        event.currentTarget.focus({ focusVisible: false } as FocusOptions);
      }
    }}
  />
));

TabTrigger.displayName = 'TabTrigger';

// Radix selects a tab on mouse down, which is also how a drag starts. Handed to
// it with `asChild`, this runs that handler on click, which a drag never fires.
const SelectOnClickButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<'button'>
>(({ onMouseDown, onClick, ...props }, ref) => (
  <button
    ref={ref}
    {...props}
    onMouseDown={(event) => event.preventDefault()}
    onClick={(event) => {
      onClick?.(event);
      if (!event.defaultPrevented) onMouseDown?.(event);
    }}
  />
));

SelectOnClickButton.displayName = 'SelectOnClickButton';

// Tab Component
export interface TabProps
  extends
    React.ComponentPropsWithoutRef<typeof RadixTabs.Trigger>,
    VariantProps<typeof tabVariants> {
  /**
   * Smaller, secondary line shown above the label, e.g. the parent of a
   * department. Once one tab in the bar has it, every tab keeps room for the
   * line so the labels line up. Ignored with `asChild`. Both lines end in "…"
   * when `className` limits the width of the tab.
   */
  subLabel?: React.ReactNode;
  /**
   * Shown below the tab on hover and keyboard focus, e.g. the full path of a
   * department. No tooltip without it. Needs a `TooltipProvider` above.
   */
  tooltip?: React.ReactNode;
  /**
   * Adds a close button: on hover with a mouse, always on touch. Also called
   * for the Delete key. Removing the tab is up to the caller.
   */
  onClose?: () => void;
  /** Accessible name of the close button. */
  closeAriaLabel?: string;
  /**
   * With `onReorder`, keeps the tab where it is: it cannot be dragged and no
   * tab can take its place. Meant for the first tabs of the bar.
   */
  fixed?: boolean;
}

export const Tab = React.forwardRef<
  React.ElementRef<typeof RadixTabs.Trigger>,
  TabProps
>((allProps, ref) => {
  const {
    className,
    size,
    subLabel,
    reserveSubLabel,
    tooltip,
    onClose,
    closeAriaLabel = 'タブを閉じる',
    fixed: _fixed,
    sortable,
    onKeyDown,
    children,
    ...props
  } = allProps as TabProps & InjectedTabProps;
  const effectiveSize = size ?? 'normal';
  const isTwoLine = !props.asChild && (subLabel != null || reserveSubLabel);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;

    if (event.key === 'Delete') onClose?.();

    const isArrow = event.key === 'ArrowLeft' || event.key === 'ArrowRight';
    if (event.shiftKey && isArrow && sortable?.onMove) {
      sortable.onMove(event.key === 'ArrowLeft' ? -1 : 1);
      // Once the new order is rendered, keep the moved tab in view.
      const tabElement = event.currentTarget;
      requestAnimationFrame(() =>
        tabElement.scrollIntoView({ block: 'nearest', inline: 'nearest' })
      );
    }
  };

  const content = isTwoLine ? (
    <span className="gap-xxxs min-w-0 flex flex-col items-start">
      <span
        className={cn(ellipsis, 'text-body-secondary text-sm leading-[1.2]')}
      >
        {subLabel ?? '\u00a0'}
      </span>
      <span className={ellipsis}>{children}</span>
    </span>
  ) : (
    children
  );
  const isDraggable = Boolean(sortable?.onMove) && !props.asChild;

  const tab = (
    <Tooltip content={tooltip} side="bottom">
      <TabTrigger
        ref={ref}
        className={cn(
          tabVariants({ size: effectiveSize }),
          isTwoLine && twoLineTabVariants({ size: effectiveSize }),
          onClose &&
            `pointer-coarse:min-w-24
            group-hover/tab:after:bg-shape-interactive-primary-default
            pointer-coarse:pr-9 group-hover/tab:after:h-[2px]`,
          sortable?.isDragSource && 'bg-surface-primary',
          sortable?.isBlocked &&
            `text-interactive-disabled
            data-[state=active]:text-interactive-disabled`,
          className
        )}
        onKeyDown={handleKeyDown}
        {...props}
        asChild={isDraggable || props.asChild}
      >
        {isDraggable ? (
          <SelectOnClickButton>{content}</SelectOnClickButton>
        ) : (
          content
        )}
      </TabTrigger>
    </Tooltip>
  );

  if (!onClose && !sortable) return tab;

  // A button cannot sit inside the tab, itself a button, so it lies on top.
  return (
    <div
      ref={sortable?.ref}
      role="presentation"
      className={cn(
        `group/tab relative inline-flex shrink-0
        has-[>[role=tab].hidden]:hidden`,
        // Offset downwards so that it does not darken the tabs beside it.
        sortable?.isDragSource && 'shadow-[0_8px_8px_-6px_rgba(14,34,28,0.35)]'
      )}
    >
      {tab}
      {onClose && !sortable?.isDragSource && (
        <span
          className="right-0 top-0 pr-xs pl-6 pointer-events-none absolute
            bottom-[3px] flex items-center
            bg-[linear-gradient(to_left,var(--background-color-surface-primary)_60%,transparent)]
            opacity-0 group-hover/tab:opacity-100
            group-has-[:focus-visible]/tab:opacity-100 pointer-coarse:bg-none
            pointer-coarse:opacity-100"
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label={closeAriaLabel}
            onClick={onClose}
            className="rounded size-6 text-interactive-heavy
              hover:bg-interactive-neutral-active pointer-events-auto
              inline-flex cursor-pointer items-center justify-center"
          >
            <IconX size={16} />
          </button>
        </span>
      )}
    </div>
  );
});

Tab.displayName = 'Tab';

export interface TabBarAddButtonProps extends Omit<
  ButtonProps,
  'children' | 'icon' | 'trailingIcon' | 'asChild'
> {
  /** Tooltip below the button, also its accessible name. */
  label: string;
}

/** "+" button for the `addButton` of a `TabBar`. Needs a `TooltipProvider` above. */
export const TabBarAddButton = React.forwardRef<
  HTMLButtonElement,
  TabBarAddButtonProps
>(({ label, onFocus, ...props }, ref) => (
  <Tooltip content={label} side="bottom" disableHoverableContent>
    <Button
      ref={ref}
      type="button"
      intent="text"
      size="xs"
      icon={IconPlus}
      aria-label={label}
      onFocus={(event) => {
        onFocus?.(event);
        // Focus handed back by a closing popover comes from no element. The
        // tooltip skips prevented events, so it does not pop up again then.
        if (!event.relatedTarget) event.preventDefault();
      }}
      {...props}
    />
  </Tooltip>
));

TabBarAddButton.displayName = 'TabBarAddButton';
