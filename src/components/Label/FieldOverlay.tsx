import type { CSSProperties, KeyboardEvent } from 'react';

import type { FieldRegion } from './regions';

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

/** Boxes, markers and outlines over the label, sized for the screen. Never part of the print. */
export function FieldOverlay({
  regions,
  scale,
  fieldStates,
  selectedField,
  hoveredField,
  onFieldClick,
  onFieldHover,
}: FieldOverlayProps) {
  const marked = new Set<string>();
  return (
    <div data-label-overlay="">
      {regions.map((region) => {
        const state = fieldStates[region.field];
        if (!state) return null;
        const { field, box } = region;
        const first = !marked.has(field);
        marked.add(field);
        const click = onFieldClick && (() => onFieldClick(field));
        const style: CSSProperties = {
          left: `${box.x * scale}mm`,
          top: `${box.y * scale}mm`,
          width: `${box.w * scale}mm`,
          height: `${box.h * scale}mm`,
          transform: region.rotation
            ? `rotate(${region.rotation}deg)`
            : undefined,
        };
        return (
          <div
            key={`${region.elementId}:${field}`}
            data-label-field=""
            data-field={field}
            data-status={state.status ?? 'ok'}
            data-selected={selectedField === field || undefined}
            data-hovered={hoveredField === field || undefined}
            role={click ? 'button' : undefined}
            tabIndex={click ? 0 : undefined}
            aria-label={state.label ?? field}
            aria-pressed={click ? selectedField === field : undefined}
            onClick={click}
            onKeyDown={click && ((e) => activateOnKey(e, click))}
            onMouseEnter={onFieldHover && (() => onFieldHover(field))}
            onMouseLeave={onFieldHover && (() => onFieldHover(null))}
            style={style}
          >
            {first && state.marker !== undefined && (
              <span
                data-label-marker=""
                aria-hidden
                style={{ background: state.color ?? '#5f726c' }}
              >
                {state.marker}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

function activateOnKey(e: KeyboardEvent, action: () => void) {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  e.preventDefault();
  action();
}
