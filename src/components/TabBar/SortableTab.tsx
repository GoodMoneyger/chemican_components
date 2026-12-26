import React from 'react';
import {
  Accessibility,
  PointerActivationConstraints,
  PointerSensor,
} from '@dnd-kit/dom';
import type { Draggable, Droppable } from '@dnd-kit/dom';
import { move } from '@dnd-kit/helpers';
import { DragDropProvider, useDragOperation } from '@dnd-kit/react';
import { isSortable, useSortable } from '@dnd-kit/react/sortable';
import type { UseSortableInput } from '@dnd-kit/react/sortable';

/** Handed to a Tab by the SortableTab around it. */
export interface TabSortable {
  ref: (element: Element | null) => void;
  /** The tab being dragged, until it has settled in its new place. */
  isDragSource: boolean;
  /** A tab that cannot move, while another one is dragged. */
  isBlocked: boolean;
  /** Moves the tab one place, for the keyboard. */
  onMove: ((offset: 1 | -1) => void) | undefined;
}

const sensors = [
  PointerSensor.configure({
    // Leave a plain click or tap, and a swipe that scrolls the bar, alone.
    activationConstraints: ({ pointerType }) =>
      pointerType === 'touch'
        ? [new PointerActivationConstraints.Delay({ value: 250, tolerance: 5 })]
        : [new PointerActivationConstraints.Distance({ value: 5 })],
    // The close button is not a grip.
    preventActivation: ({ target }) =>
      target instanceof Element && !target.closest('[role="tab"]'),
  }),
];

// Swap with a tab once the dragged one covers half of it. The default goes by
// the pointer, which makes tabs of different widths swap back and forth. It
// also loses the target when the pointer leaves the bar.
const collisionDetector: NonNullable<UseSortableInput['collisionDetector']> = ({
  dragOperation,
  droppable,
}) => {
  const source = dragOperation.source as Draggable | null;
  const target = droppable as unknown as Droppable;
  if (!isSortable(source) || !isSortable(target)) return null;
  if (!dragOperation.shape || !target.shape) return null;

  const distance = target.index - source.index;
  const dragged = dragOperation.shape.current.boundingRectangle;
  const targetCenter = target.shape.center.x;
  const isOwnPlace = distance === 0;
  const isHalfCovered =
    distance > 0 ? dragged.right > targetCenter : dragged.left < targetCenter;
  if (!isOwnPlace && !isHalfCovered) return null;

  return {
    id: target.id,
    // The farthest covered tab wins, and the dragged tab's own place is last.
    value: Math.abs(distance),
    // CollisionPriority.Normal and CollisionType.Collision
    priority: 2,
    type: 0,
  };
};

interface SortableTabsProviderProps {
  /** Every tab's `value` in the current order. */
  values: string[];
  onReorder: ((values: string[]) => void) | undefined;
  children: React.ReactNode;
}

export const SortableTabsProvider = ({
  values,
  onReorder,
  children,
}: SortableTabsProviderProps) => (
  <DragDropProvider
    sensors={sensors}
    // It would announce the tabs as pressed or disabled, in English.
    plugins={(defaults) =>
      defaults.filter((plugin) => plugin !== Accessibility)
    }
    onDragEnd={(event) => {
      // `move` returns the same array when the drag changed nothing.
      const next = move(values, event);
      if (next !== values) onReorder?.(next);
    }}
  >
    {children}
  </DragDropProvider>
);

interface SortableTabProps {
  value: string;
  index: number;
  disabled: boolean;
  onMove: (offset: 1 | -1) => void;
  children: React.ReactElement<{ sortable?: TabSortable }>;
}

export const SortableTab = ({
  value,
  index,
  disabled,
  onMove,
  children,
}: SortableTabProps) => {
  const { ref, isDragSource } = useSortable({
    id: value,
    index,
    disabled,
    collisionDetector,
  });
  const isAnyTabDragged = useDragOperation().source != null;

  return React.cloneElement(children, {
    sortable: {
      ref,
      isDragSource,
      isBlocked: disabled && isAnyTabDragged,
      onMove: disabled ? undefined : onMove,
    },
  });
};
