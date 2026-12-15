import { useRef, useState } from 'react';
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from 'react';

import type { TextLayout } from '../fit';
import { LabelRenderer } from '../LabelRenderer';
import type { LabelRendererProps } from '../LabelRenderer';
import type { Box, TemplateDocument } from '../spec-types';
import { PX_PER_MM } from '../textStyle';

import {
  applyEdit,
  boxOf,
  canResize,
  isEditable,
  maxBoxIsBox,
  sameLayout,
  STEP_MM,
  unusedMaxEdge,
  withElement,
} from './geometry';
import type { EditableElement, Edit, Handle } from './geometry';
import './label-editor.css';

const NO_VALUES: LabelRendererProps['values'] = {};
const HANDLES: Handle[] = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];
const HANDLE_PX = 8;
const EDGE_PX = 6;

/** How an element's box is marked, e.g. in the color of its field's source. */
export interface ElementMark {
  color?: string;
  label?: ReactNode;
  dashed?: boolean;
}

export interface LabelLayoutEditorProps extends Omit<
  LabelRendererProps,
  'template' | 'values' | 'className'
> {
  template: TemplateDocument;
  /** Field values to draw; without them only the template's own text and images show. */
  values?: LabelRendererProps['values'];
  /** Called with the changed template when a drag or a key press ends. */
  onChange: (template: TemplateDocument) => void;
  /** Selected element id. Leave out to let the editor keep the selection itself. */
  selectedId?: string | null;
  onSelect?: (id: string | null) => void;
  /** Marks an element's box; return nothing to leave it unmarked. */
  markElement?: (element: EditableElement) => ElementMark | undefined;
  /** Show every text's max box, not only the selected one's. */
  showMaxBoxes?: boolean;
  className?: string;
}

interface Drag {
  element: EditableElement;
  target: Edit['target'];
  handle?: Handle | undefined;
  startX: number;
  startY: number;
  mmPerPx: number;
}

/**
 * Moves and resizes the boxes of a label: text, image, pictogram and barcode boxes, and the max box a text may grow
 * into. The label itself is drawn by LabelRenderer, so the editor shows exactly what the PDF prints.
 * Arrow keys move the selected box by 0.1 mm, with Shift by 1 mm.
 */
export function LabelLayoutEditor({
  template,
  onChange,
  selectedId: selectedProp,
  onSelect,
  markElement,
  showMaxBoxes = false,
  scale = 1,
  onLayout,
  className,
  values = NO_VALUES,
  ...rendererProps
}: LabelLayoutEditorProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [ownSelection, setOwnSelection] = useState<string | null>(null);
  const [draft, setDraft] = useState<TemplateDocument | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [overflowing, setOverflowing] = useState<Set<string>>(new Set());

  const shown = draft ?? template;
  const { widthMm, heightMm } = shown.page;
  const selectedId = selectedProp === undefined ? ownSelection : selectedProp;
  const elements = shown.elements.filter(isEditable);
  const selected = elements.find((e) => e.id === selectedId);
  // Handles keep their screen size at any scale.
  const px = 1 / (PX_PER_MM * scale);

  const select = (id: string | null) => {
    setOwnSelection(id);
    onSelect?.(id);
  };

  const startDrag = (
    event: ReactPointerEvent,
    element: EditableElement,
    target: Edit['target'],
    handle?: Handle
  ) => {
    if (event.button !== 0) return;
    event.stopPropagation();
    select(element.id);
    svgRef.current?.setPointerCapture(event.pointerId);
    svgRef.current?.focus({ preventScroll: true });
    const rect = svgRef.current?.getBoundingClientRect();
    setDrag({
      element,
      target,
      handle,
      startX: event.clientX,
      startY: event.clientY,
      mmPerPx: rect?.width ? widthMm / rect.width : px,
    });
  };

  const moveDrag = (event: ReactPointerEvent) => {
    if (!drag) return;
    const edit: Edit = {
      target: drag.target,
      handle: drag.handle,
      dx: (event.clientX - drag.startX) * drag.mmPerPx,
      dy: (event.clientY - drag.startY) * drag.mmPerPx,
    };
    const edited = applyEdit(drag.element, edit, template.page);
    setDraft(
      sameLayout(edited, drag.element) ? null : withElement(template, edited)
    );
  };

  const endDrag = () => {
    if (draft) onChange(draft);
    setDraft(null);
    setDrag(null);
  };

  const onKeyDown = (event: ReactKeyboardEvent) => {
    if (event.key === 'Escape') return select(null);
    const direction = ARROWS[event.key];
    if (!direction || !selected || drag) return;
    event.preventDefault();
    const step = event.shiftKey ? 1 : STEP_MM;
    const moved = applyEdit(
      selected,
      { target: 'box', dx: direction[0] * step, dy: direction[1] * step },
      template.page
    );
    if (!sameLayout(moved, selected)) onChange(withElement(template, moved));
  };

  const reportLayout = (layouts: Record<string, TextLayout>) => {
    const ids = Object.entries(layouts)
      .filter(([, l]) => !l.fits)
      .map(([id]) => id);
    setOverflowing((prev) =>
      prev.size === ids.length && ids.every((id) => prev.has(id))
        ? prev
        : new Set(ids)
    );
    onLayout?.(layouts);
  };

  return (
    <div
      data-label-editor=""
      className={className}
      style={{ width: `${widthMm * scale}mm`, height: `${heightMm * scale}mm` }}
    >
      <LabelRenderer
        {...rendererProps}
        values={values}
        template={shown}
        scale={scale}
        onLayout={reportLayout}
      />
      <svg
        ref={svgRef}
        data-label-editor-overlay=""
        viewBox={`0 0 ${widthMm} ${heightMm}`}
        tabIndex={0}
        onPointerDown={() => select(null)}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={() => {
          setDraft(null);
          setDrag(null);
        }}
        onKeyDown={onKeyDown}
      >
        {elements.map((element) => {
          const mark = markElement?.(element);
          return (
            <g
              key={element.id}
              data-element-id={element.id}
              transform={rotation(element)}
              style={mark?.color ? { color: mark.color } : undefined}
            >
              {(showMaxBoxes || element.id === selectedId) &&
                element.type === 'text' &&
                element.fit &&
                !maxBoxIsBox(element) && (
                  <rect {...rectProps(element.fit.maxBox)} data-max-box="" />
                )}
              <rect
                {...rectProps(boxOf(element))}
                data-box=""
                data-selected={element.id === selectedId || undefined}
                data-overflowing={overflowing.has(element.id) || undefined}
                data-dashed={mark?.dashed || undefined}
                onPointerDown={(e) => startDrag(e, element, 'box')}
              />
              {mark?.label && (
                <text
                  data-mark=""
                  x={element.x}
                  y={element.y - 3 * px}
                  fontSize={11 * px}
                >
                  {mark.label}
                </text>
              )}
            </g>
          );
        })}
        {selected && (
          <g transform={rotation(selected)}>
            {selected.type === 'text' &&
              selected.fit &&
              !maxBoxIsBox(selected) &&
              canResize(selected) && (
                <MaxBoxGrips
                  box={selected.fit.maxBox}
                  fixedEdge={unusedMaxEdge(selected)}
                  px={px}
                  onGrab={(e, handle) =>
                    startDrag(e, selected, 'maxBox', handle)
                  }
                />
              )}
            {canResize(selected) &&
              HANDLES.map((handle) => (
                <rect
                  key={handle}
                  {...handleRect(boxOf(selected), handle, HANDLE_PX * px)}
                  data-handle={handle}
                  onPointerDown={(e) => startDrag(e, selected, 'box', handle)}
                />
              ))}
          </g>
        )}
      </svg>
    </div>
  );
}

const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

/** The max box's edges and corners, grabbable even where they lie on the text's own box. */
function MaxBoxGrips({
  box,
  fixedEdge,
  px,
  onGrab,
}: {
  box: Box;
  fixedEdge: 'n' | 's' | undefined;
  px: number;
  onGrab: (event: ReactPointerEvent, handle: Handle) => void;
}) {
  const edge = EDGE_PX * px;
  const right = box.x + box.w;
  const bottom = box.y + box.h;
  const strips: Record<'n' | 's' | 'e' | 'w', Box> = {
    n: { x: box.x, y: box.y - edge / 2, w: box.w, h: edge },
    s: { x: box.x, y: bottom - edge / 2, w: box.w, h: edge },
    w: { x: box.x - edge / 2, y: box.y, w: edge, h: box.h },
    e: { x: right - edge / 2, y: box.y, w: edge, h: box.h },
  };
  return (
    <g>
      {Object.entries(strips).map(([handle, strip]) =>
        handle === fixedEdge ? null : (
          <rect
            key={handle}
            {...rectProps(strip)}
            data-max-edge={handle}
            onPointerDown={(e) => onGrab(e, handle as Handle)}
          />
        )
      )}
      {(['nw', 'ne', 'se', 'sw'] as const).map((handle) => (
        <rect
          key={handle}
          {...handleRect(box, handle, HANDLE_PX * px)}
          data-max-handle={handle}
          data-sideways={(fixedEdge && handle.includes(fixedEdge)) || undefined}
          onPointerDown={(e) => onGrab(e, handle)}
        />
      ))}
    </g>
  );
}

function rectProps(box: Box) {
  return { x: box.x, y: box.y, width: box.w, height: box.h };
}

function handleRect(box: Box, handle: Handle, size: number) {
  const x = handle.includes('w')
    ? box.x
    : handle.includes('e')
      ? box.x + box.w
      : box.x + box.w / 2;
  const y = handle.includes('n')
    ? box.y
    : handle.includes('s')
      ? box.y + box.h
      : box.y + box.h / 2;
  return { x: x - size / 2, y: y - size / 2, width: size, height: size };
}

function rotation(element: EditableElement): string | undefined {
  if (!element.rotation) return undefined;
  return `rotate(${element.rotation} ${element.x + element.w / 2} ${element.y + element.h / 2})`;
}
