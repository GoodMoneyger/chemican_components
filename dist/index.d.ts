export * from './components';
/**
 * Radix `Slot` re-export for consuming apps that need to merge props onto an
 * arbitrary child (e.g. tooltip wrappers), so they don't have to depend on
 * radix directly.
 */
export declare const Slot: import('react').ForwardRefExoticComponent<import('react').HTMLAttributes<HTMLElement> & {
    children?: React.ReactNode | undefined;
} & import('react').RefAttributes<HTMLElement>>;
