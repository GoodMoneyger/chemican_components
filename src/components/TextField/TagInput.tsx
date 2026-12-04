import React, {
  useState,
  useCallback,
  useRef,
  type KeyboardEvent,
  type ChangeEvent,
} from 'react';

import type { IconProp } from '../../lib/utils';
import { cn, renderIcon } from '../../lib/utils';
import { useCompositionGuard } from '../../lib/hooks';
import { Tag } from '../Tag/Tag';
import type { TagColorCode } from '../Tag/Tag';

import { inputWrapperVariants, iconVariants } from './TextField';

export interface TagInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'value' | 'onChange' | 'onKeyDown'
  > {
  value: string[];
  onChange: (value: string[]) => void;
  maxTags?: number;
  allowDuplicates?: boolean;
  separators?: string[];
  inputValue?: string;
  onInputChange?: (inputValue: string) => void;
  prefixIcon?: IconProp;
  trailingIcon?: IconProp;
  trailingIconSize?: number;
  prefixIconSize?: number;
  invalid?: boolean;
  helperText?: React.ReactNode;
  onValidateTag?: (tag: string) => { valid: boolean; error?: React.ReactNode };
  defaultValidationError?: React.ReactNode;
  tagColorCode?: TagColorCode;
  /**
   * Splits pasted text into tags. When it returns more than one, they are
   * added as tags instead of being pasted into the input.
   */
  splitPastedText?: (text: string) => string[];
}

export const TagInput = React.forwardRef<HTMLInputElement, TagInputProps>(
  (
    {
      value: tags,
      onChange,
      maxTags,
      allowDuplicates = true,
      separators = [',', '、'],
      placeholder = 'Add tags...',
      inputValue: controlledInputValue,
      onInputChange,
      helperText,
      prefixIcon,
      trailingIcon,
      trailingIconSize = 14,
      prefixIconSize = 14,
      invalid,
      disabled,
      className,
      onValidateTag,
      defaultValidationError = 'Invalid tag',
      tagColorCode = 0,
      splitPastedText,
      onPaste,
      ...inputProps
    },
    ref
  ) => {
    // Internal state for input text
    const [internalInputValue, setInternalInputValue] = useState('');
    const inputValue = controlledInputValue ?? internalInputValue;
    const setInputValue = onInputChange ?? setInternalInputValue;

    // Track focus state for helper text
    const [isFocused, setIsFocused] = useState(false);

    const { compositionHandlers, guardKeyHandler } =
      useCompositionGuard<HTMLInputElement>();

    // Track validation error
    const [validationError, setValidationError] =
      useState<React.ReactNode>(null);

    const inputRef = useRef<HTMLInputElement>(null);

    React.useImperativeHandle(ref, () => inputRef.current!);

    const separatorRegex = React.useMemo(() => {
      const escapedSeparators = separators.map((s) =>
        s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      );
      return new RegExp(escapedSeparators.join('|'));
    }, [separators]);

    // Helper: Add tags. Each one is checked against the tags before it, so
    // a batch can't add duplicates or go past maxTags.
    const addTags = useCallback(
      (rawTags: string[]) => {
        const nextTags = [...tags];
        let error: React.ReactNode = null;

        for (const rawTag of rawTags) {
          const tag = rawTag.trim();
          if (!tag) continue;
          if (!allowDuplicates && nextTags.includes(tag)) continue;
          if (maxTags && nextTags.length >= maxTags) break;

          if (onValidateTag) {
            const validationResult = onValidateTag(tag);
            if (!validationResult.valid) {
              error = validationResult.error ?? defaultValidationError;
              continue;
            }
          }

          nextTags.push(tag);
        }

        if (error) {
          setValidationError(error);
        }
        if (nextTags.length === tags.length) return;

        onChange(nextTags);
        setInputValue('');
        if (!error) {
          setValidationError(null);
        }
      },
      [
        tags,
        onChange,
        allowDuplicates,
        maxTags,
        setInputValue,
        onValidateTag,
        defaultValidationError,
      ]
    );

    // Helper: Remove tag
    const removeTag = useCallback(
      (index: number) => {
        const newTags = tags.filter((_, i) => i !== index);
        onChange(newTags);
      },
      [tags, onChange]
    );

    // Handle input change - check for separators
    const handleInputChange = useCallback(
      (e: ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;

        const lastChar = newValue[newValue.length - 1];
        if (lastChar && separators.includes(lastChar)) {
          const tagValue = newValue.slice(0, -1);
          if (tagValue) {
            addTags([tagValue]);
          }
          return;
        }

        const parts = newValue.split(separatorRegex);
        if (parts.length > 1) {
          addTags(parts);
          return;
        }

        setInputValue(newValue);
      },
      [separators, separatorRegex, addTags, setInputValue]
    );

    // Handle key down - Enter and Backspace
    const handleKeyDown = useCallback(
      (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && inputValue.trim()) {
          e.preventDefault();
          addTags([inputValue]);
        }

        if (
          (e.key === 'Backspace' || e.key === 'Delete') &&
          !inputValue &&
          tags.length > 0
        ) {
          e.preventDefault();
          removeTag(tags.length - 1);
        }
      },
      [inputValue, tags.length, addTags, removeTag]
    );

    // Handle blur - add current value as tag if not empty
    const handleBlur = useCallback(() => {
      if (inputValue.trim()) {
        addTags([inputValue]);
      }
      setIsFocused(false);
      // Clear validation error on blur
      setValidationError(null);
    }, [inputValue, addTags]);

    const handlePaste = useCallback(
      (e: React.ClipboardEvent<HTMLInputElement>) => {
        onPaste?.(e);
        if (!splitPastedText || e.defaultPrevented) return;
        const pasted = splitPastedText(e.clipboardData.getData('text'));
        if (pasted.filter((tag) => tag.trim()).length <= 1) return;
        e.preventDefault();
        addTags(pasted);
      },
      [onPaste, splitPastedText, addTags]
    );

    const isDisabled = disabled || (maxTags ? tags.length >= maxTags : false);
    const showPlaceholder = tags.length === 0 && !inputValue;
    const hasPrefix = !!prefixIcon;
    const hasTrailing = !!trailingIcon;

    return (
      <>
        <div
          className={cn(
            inputWrapperVariants({ invalid }),
            'min-h-11.5 !h-auto max-h-[12.5rem] overflow-y-auto',
            className
          )}
        >
          {prefixIcon && (
            <div
              className={iconVariants({
                position: 'prefix',
              })}
            >
              {renderIcon(prefixIcon, { size: prefixIconSize })}
            </div>
          )}

          <div
            className={cn(
              'gap-xxs min-h-6 min-w-0 flex flex-1 flex-wrap items-center',
              hasPrefix ? 'pl-0' : 'pl-sm',
              hasTrailing ? 'pr-0' : 'pr-sm',
              'py-xxs'
            )}
          >
            {tags.map((tag, index) => (
              <Tag
                key={index}
                colorCode={tagColorCode}
                disabled={disabled ?? false}
                {...(!disabled && { onRemove: () => removeTag(index) })}
              >
                {tag}
              </Tag>
            ))}

            <input
              ref={inputRef}
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={guardKeyHandler(handleKeyDown)}
              onFocus={() => setIsFocused(true)}
              onBlur={handleBlur}
              onPaste={handlePaste}
              onCompositionStart={compositionHandlers.onCompositionStart}
              onCompositionEnd={compositionHandlers.onCompositionEnd}
              placeholder={showPlaceholder ? placeholder : ''}
              disabled={isDisabled}
              className={cn(
                'min-w-24 min-h-6 flex-1 bg-transparent outline-none',
                'text-body-primary placeholder:text-body-placeholder',
                'disabled:text-body-disabled py-0 px-0 leading-[100%]'
              )}
              {...inputProps}
            />
          </div>

          {trailingIcon && (
            <div
              className={iconVariants({
                position: 'trailing',
              })}
            >
              {renderIcon(trailingIcon, { size: trailingIconSize })}
            </div>
          )}
        </div>

        {/* Helper text or error message - always takes up space to prevent layout jumps */}
        {(helperText || validationError) && (
          <p
            className={cn(
              'mt-xxs text-sm',
              validationError ? 'text-body-alert' : 'text-body-secondary',
              !validationError && !isFocused && 'invisible'
            )}
          >
            {validationError || helperText}
          </p>
        )}
      </>
    );
  }
);

TagInput.displayName = 'TagInput';
