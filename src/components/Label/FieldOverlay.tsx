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

const STATUS_RANK = { ok: 0, todo: 1, required: 2 } as const;

/**
 * Boxes, markers and outlines over the label, sized for the screen. Never part of the print.
 * An element with several fields gets one box, which selects its first field, and one marker per field.
 */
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
  const handlers = (field: string) => {
    const click = onFieldClick && (() => onFieldClick(field));
    return {
      click,
      onClick: click,
      onKeyDown: click && ((e: KeyboardEvent) => activateOnKey(e, click)),
      onMouseEnter: onFieldHover && (() => onFieldHover(field)),
      onMouseLeave: onFieldHover && (() => onFieldHover(null)),
    };
  };
  return (
    <div data-label-overlay="">
      {regions.map((region) => {
        const fields = region.fields.filter((f) => fieldStates[f]);
        const [main] = fields;
        if (main === undefined) return null;
        const shared = fields.length > 1;
        const markers = fields.filter((f) => {
          const show =
            (shared || !marked.has(f)) && fieldStates[f]?.marker !== undefined;
          marked.add(f);
          return show;
        });
        const status = fields
          .map((f) => fieldStates[f]?.status ?? 'ok')
          .reduce((a, b) => (STATUS_RANK[b] > STATUS_RANK[a] ? b : a));
        const { box } = region;
        const style: CSSProperties = {
          left: `${box.x * scale}mm`,
          top: `${box.y * scale}mm`,
          width: `${box.w * scale}mm`,
          height: `${box.h * scale}mm`,
          transform: region.rotation
            ? `rotate(${region.rotation}deg)`
            : undefined,
        };
        const { click, ...boxHandlers } = handlers(main);
        return (
          <div key={region.elementId} data-label-region="" style={style}>
            <div
              data-label-field=""
              data-field={main}
              data-status={status}
              data-selected={
                (selectedField != null && fields.includes(selectedField)) ||
                undefined
              }
              data-hovered={
                (hoveredField != null && fields.includes(hoveredField)) ||
                undefined
              }
              role={click ? 'button' : undefined}
              tabIndex={click ? 0 : undefined}
              aria-label={fieldStates[main]?.label ?? main}
              aria-pressed={click ? selectedField === main : undefined}
              {...boxHandlers}
            />
            {markers.length > 0 && (
              <div data-label-markers="">
                {markers.map((field) => {
                  const state = fieldStates[field];
                  const { click: pick, ...markerHandlers } = handlers(field);
                  const target = shared && pick;
                  return (
                    <span
                      key={field}
                      data-label-marker=""
                      data-status={state?.status ?? 'ok'}
                      data-selected={selectedField === field || undefined}
                      role={target ? 'button' : undefined}
                      tabIndex={target ? 0 : undefined}
                      aria-label={target ? (state?.label ?? field) : undefined}
                      aria-pressed={
                        target ? selectedField === field : undefined
                      }
                      aria-hidden={target ? undefined : true}
                      style={{ background: state?.color ?? '#5f726c' }}
                      {...markerHandlers}
                    >
                      {state?.marker}
                    </span>
                  );
                })}
              </div>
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
