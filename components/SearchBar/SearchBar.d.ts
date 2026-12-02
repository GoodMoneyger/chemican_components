import { default as React } from '../../../node_modules/react';
import { VariantProps } from 'class-variance-authority';
declare const searchBarWrapperVariants: (props?: ({
    size?: "sm" | "md" | "lg" | null | undefined;
    state?: "default" | "disabled" | "filled" | null | undefined;
} & import('class-variance-authority/dist/types').ClassProp) | undefined) => string;
export interface SearchBarProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>, VariantProps<typeof searchBarWrapperVariants> {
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
}
export declare const SearchBar: React.ForwardRefExoticComponent<SearchBarProps & React.RefAttributes<HTMLInputElement>>;
export {};
