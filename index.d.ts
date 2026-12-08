export * from './components';
/**
 * Radix `Slot` re-export for consuming apps that need to merge props onto an
 * arbitrary child (e.g. tooltip wrappers), so they don't have to depend on
 * radix directly.
 */
export declare const Slot: import('../node_modules/react').ForwardRefExoticComponent<import('../node_modules/react').HTMLAttributes<HTMLElement> & {
    children?: React.ReactNode | undefined;
} & import('../node_modules/react').RefAttributes<HTMLElement>>;
