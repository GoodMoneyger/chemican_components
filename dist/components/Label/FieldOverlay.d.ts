import { FieldRegion } from './regions';
/** How the editor shows one field over the label. */
export interface LabelFieldState {
    /** Number in the corner of the field's first box, e.g. its position in the field list. */
    marker?: number | string;
    /** Marker background. */
    color?: string;
    /** todo: the user still has to check it (orange). required: a required field is empty (red). */
    status?: 'ok' | 'todo' | 'required';
    /** Accessible name of the field's boxes. */
    label?: string;
}
export interface FieldOverlayProps {
    regions: FieldRegion[];
    scale: number;
    fieldStates: Record<string, LabelFieldState>;
    selectedField?: string | null | undefined;
    hoveredField?: string | null | undefined;
    onFieldClick?: ((key: string) => void) | undefined;
    onFieldHover?: ((key: string | null) => void) | undefined;
}
/**
 * Boxes, markers and outlines over the label, sized for the screen. Never part of the print.
 * An element with several fields gets one box, which selects its first field, and one marker per field.
 */
export declare function FieldOverlay({ regions, scale, fieldStates, selectedField, hoveredField, onFieldClick, onFieldHover, }: FieldOverlayProps): import("react/jsx-runtime").JSX.Element;
