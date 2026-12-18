import React, { useEffect } from 'react';
import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';
import { IconSearch, IconX } from '@tabler/icons-react';

import { cn } from '../../lib/utils';
import { useCompositionGuard, useIsTruncated } from '../../lib/hooks';
import { Tag } from '../Tag';
import { Tooltip } from '../Tooltip';

const searchBarWrapperVariants = cva(
  `rounded-sm bg-surface-primary border-interactive-default
  hover:border-interactive-hover focus-within:border-interactive-hover
  focus-within:ring-interactive-focused flex w-auto overflow-hidden border
  transition-all focus-within:ring-4`,
  {
    variants: {
      size: {
        sm: 'min-h-8 text-sm',
        md: 'min-h-10 text-md',
        lg: 'min-h-12 text-md',
      },
      state: {
        default: '',
        filled: '',
        disabled: `!border-interactive-default bg-input-disabled
        text-body-disabled pointer-events-none cursor-not-allowed`,
      },
    },
    defaultVariants: {
      size: 'md',
      state: 'default',
    },
  }
);

const inputWrapperClasses =
  'gap-xxs px-sm py-xxs disabled:bg-input-disabled flex min-h-full min-w-0 flex-1 items-center';

const inputGroupClasses = `rounded-l-sm gap-1 disabled:bg-input-disabled flex min-h-full min-w-0 flex-1 flex-row
  flex-wrap items-center justify-start`;

const inputClasses = `min-w-24 min-h-5.5 text-md text-body-primary disabled:bg-input-disabled
  disabled:text-body-disabled placeholder:text-body-disabled flex-1
  bg-transparent leading-[100%] tracking-[0%] outline-none
  focus:placeholder-transparent disabled:cursor-not-allowed h-full`;

const buttonVariants = cva(
  `bg-shape-accent-gray-pale px-sm text-md text-shape-primary
  border-l-interactive-default hover:bg-interactive-neutral-hover
  hover:text-interactive-primary-hover focus:bg-shape-accent-gray-pale
  focus:text-interactive-primary-hover
  group-hover/wrapper:bg-shape-accent-gray-pale
  disabled:bg-shape-accent-gray-pale disabled:text-body-disabled
  disabled:hover:bg-shape-accent-gray-pale disabled:hover:text-body-disabled
  focus:ring-interactive-focused
  group-focus-within:border-l-interactive-primary-default cursor-pointer
  items-center justify-center border-l text-center focus:ring-4
  focus:outline-none disabled:cursor-not-allowed`,
  {
    variants: {
      size: {
        sm: 'text-sm',
        md: 'text-md',
        lg: 'text-md',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);
const supportTextClasses = 'gap-xs text-sm text-body-inverse flex-row';
interface KeywordChipProps {
  keyword: string;
  size: 'sm' | 'md';
  disabled: boolean;
  onRemove: () => void;
  removeAriaLabel: string;
}

const KeywordChip = ({
  keyword,
  size,
  disabled,
  onRemove,
  removeAriaLabel,
}: KeywordChipProps) => {
  const { ref, isTruncated } = useIsTruncated<HTMLSpanElement>();
  const [tooltipOpen, setTooltipOpen] = React.useState(false);

  return (
    // Keep the input focused when the chip or its remove button is clicked
    <span
      className="min-w-0 flex max-w-full"
      onMouseDown={(e) => e.preventDefault()}
    >
      <Tag
        variant="secondary"
        size={size}
        disabled={disabled}
        onRemove={onRemove}
        removeAriaLabel={removeAriaLabel}
      >
        <Tooltip
          content={keyword}
          open={tooltipOpen}
          onOpenChange={(open) => setTooltipOpen(open && isTruncated)}
        >
          <span ref={ref} className="block h-full truncate">
            {keyword}
          </span>
        </Tooltip>
      </Tag>
    </span>
  );
};

export interface SearchBarProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof searchBarWrapperVariants> {
  value?: string;
  classname?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSearch?: (keywords: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  state?: 'default' | 'filled' | 'disabled';
  supportText?: React.ReactNode;
  searchButtonText?: React.ReactNode;
  searchOnKeywordAdd?: boolean;
  initialKeywords?: string[];
  /** Accessible name of each keyword's remove button. */
  removeKeywordAriaLabel?: string;
  /**
   * Leaves the keywords out of the bar, for pages that list them elsewhere.
   * The bar then only holds the text being typed.
   */
  hideKeywords?: boolean;
  /**
   * Splits pasted text into keywords. When it returns more than one, they are
   * added as keywords instead of being pasted into the input.
   */
  splitPastedText?: (text: string) => string[];
  /**
   * Keeps at most this many keywords. Keywords added past it, by typing,
   * pasting or `initialKeywords`, are dropped.
   */
  maxKeywords?: number;
}

export const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  (
    {
      size = 'md',
      state,
      value = '',
      className,
      onChange,
      onSearch,
      placeholder,
      disabled: disabledProp,
      supportText,
      searchButtonText = '検索',
      searchOnKeywordAdd = false,
      initialKeywords,
      removeKeywordAriaLabel = 'Remove keyword',
      hideKeywords = false,
      splitPastedText,
      maxKeywords,
      onPaste,
      ...props
    },
    ref
  ) => {
    const disabled = disabledProp || state === 'disabled';

    const capKeywords = (next: string[]) =>
      maxKeywords === undefined ? next : next.slice(0, maxKeywords);

    const [keywords, setKeywords] = React.useState<string[]>(() =>
      capKeywords(initialKeywords ?? [])
    );
    const [inputFocused, setInputFocused] = React.useState(false);

    let resolvedState: 'default' | 'filled' | 'disabled';

    if (typeof state === 'string') {
      resolvedState = state;
    } else if (disabled) {
      resolvedState = 'disabled';
    } else if (keywords.length > 0) {
      resolvedState = 'filled';
    } else {
      resolvedState = 'default';
    }
    const prevResolvedState = React.useRef(resolvedState);

    const { compositionHandlers, guardKeyHandler } =
      useCompositionGuard<HTMLInputElement>();

    useEffect(() => {
      // If transitioning from 'filled' to another state, clear keywords
      if (
        prevResolvedState.current === 'filled' &&
        resolvedState !== 'filled'
      ) {
        setKeywords([]);
      }
      prevResolvedState.current = resolvedState;
    }, [resolvedState]);

    // Handle input change
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return; // Prevent changes if disabled
      if (onChange) onChange(e);
    };

    // Handle Enter key to confirm keyword
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (disabled) return;
      if (e.key === 'Enter' && value.trim()) {
        const newKeywords = capKeywords([...keywords, value.trim()]);
        setKeywords(newKeywords);
        if (onChange) {
          const event = {
            ...e,
            target: { value: '' },
          } as unknown as React.ChangeEvent<HTMLInputElement>;
          onChange(event);
        }
        // Trigger search immediately when keyword is added (if enabled)
        if (searchOnKeywordAdd && onSearch) {
          onSearch(newKeywords);
        }
        e.preventDefault();
      }
      // Delete last chip if input is empty and Backspace/Delete is pressed
      if (
        (e.key === 'Backspace' || e.key === 'Delete') &&
        !value &&
        keywords.length > 0 &&
        !hideKeywords
      ) {
        const newKeywords = keywords.slice(0, -1);
        setKeywords(newKeywords);
        // Trigger search when keyword is removed (if enabled)
        if (searchOnKeywordAdd && onSearch) {
          onSearch(newKeywords);
        }
        e.preventDefault();
      }
    };
    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
      onPaste?.(e);
      if (disabled || !splitPastedText || e.defaultPrevented) return;
      const pasted = splitPastedText(e.clipboardData.getData('text'))
        .map((keyword) => keyword.trim())
        .filter(Boolean);
      if (pasted.length <= 1) return;
      e.preventDefault();
      const newKeywords = capKeywords([...keywords, ...pasted]);
      setKeywords(newKeywords);
      if (searchOnKeywordAdd && onSearch) {
        onSearch(newKeywords);
      }
    };

    // Remove keyword chip
    const handleRemoveKeyword = (idx: number) => {
      if (disabled) return; // Prevent changes if disabled
      const newKeywords = keywords.filter((_, i) => i !== idx);
      setKeywords(newKeywords);
      // Trigger search when keyword is removed (if enabled)
      if (searchOnKeywordAdd && onSearch) {
        onSearch(newKeywords);
      }
    };

    return (
      <div
        className={cn(
          'group relative flex flex-col',
          disabled ? 'pointer-events-none' : '',
          className
        )}
        aria-disabled={disabled ? 'true' : undefined}
      >
        <div
          className={cn(
            searchBarWrapperVariants({
              size,
              state: resolvedState,
            }),
            'group/wrapper'
          )}
        >
          {/* Chips + Input area */}
          <div className={cn(inputWrapperClasses)}>
            <span
              className="text-shape-primary
                disabled:text-shape-interactive-disabled flex items-center"
            >
              <IconSearch size={20} />
            </span>
            <div className={cn(inputGroupClasses)}>
              {!hideKeywords &&
                keywords.map((kw, idx) => (
                  <KeywordChip
                    key={`${idx}-${kw}`}
                    keyword={kw}
                    size={size === 'sm' ? 'sm' : 'md'}
                    disabled={disabled}
                    onRemove={() => handleRemoveKeyword(idx)}
                    removeAriaLabel={removeKeywordAriaLabel}
                  />
                ))}
              <input
                ref={ref}
                className={cn(inputClasses)}
                type="text"
                value={value}
                onChange={handleInputChange}
                onKeyDown={guardKeyHandler(handleKeyDown)}
                onPaste={handlePaste}
                onCompositionStart={compositionHandlers.onCompositionStart}
                onCompositionEnd={compositionHandlers.onCompositionEnd}
                onFocus={(e) => {
                  setInputFocused(true);
                  props.onFocus?.(e);
                }}
                onBlur={(e) => {
                  setInputFocused(false);
                  props.onBlur?.(e);
                }}
                placeholder={
                  !hideKeywords &&
                  (resolvedState === 'filled' || keywords.length > 0)
                    ? ''
                    : placeholder
                }
                disabled={disabled}
                {...props}
              />
            </div>
            {(value || (keywords.length > 0 && !hideKeywords)) && !disabled && (
              <button
                type="button"
                aria-label="Clear"
                className="text-shape-primary cursor-pointer"
                onClick={() => {
                  // Clear both input text and keywords
                  if (onChange) {
                    onChange({
                      target: { value: '' },
                    } as React.ChangeEvent<HTMLInputElement>);
                  }
                  if (hideKeywords) return;
                  onSearch?.([]);
                  setKeywords([]); // Clear all chips/keywords
                }}
                tabIndex={-1}
              >
                <IconX size={20} />
              </button>
            )}
          </div>
          {/* Search button - always fixed at right */}
          <button
            type="button"
            className={cn(
              buttonVariants({
                size,
              })
            )}
            onClick={() => {
              let finalKeywords = keywords;
              if (value.trim()) {
                finalKeywords = capKeywords([...keywords, value.trim()]);
                setKeywords(finalKeywords);
                if (onChange) {
                  onChange({
                    target: { value: '' },
                  } as React.ChangeEvent<HTMLInputElement>);
                }
              }
              onSearch?.(finalKeywords);
            }}
            disabled={disabled}
          >
            {searchButtonText}
          </button>
        </div>
        {supportText && (
          <div
            className={cn(
              supportTextClasses,
              `z-tooltip bg-surface-tooltip-neutral rounded-sm px-xs py-xxs
              leading-tight left-0 mt-xxs absolute top-full`,
              inputFocused ? 'flex' : 'hidden'
            )}
          >
            {supportText}
          </div>
        )}
      </div>
    );
  }
);

SearchBar.displayName = 'SearchBar';
