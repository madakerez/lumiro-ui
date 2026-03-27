import { type ReactNode, useCallback } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useState } from 'react';
import styles from './kanban.module.scss';

export interface KanbanColumn<T = any> {
  id: string;
  title: string;
  items: T[];
}

export interface KanbanMoveEvent<T = any> {
  item: T;
  fromColumnId: string;
  toColumnId: string;
  fromIndex: number;
  toIndex: number;
}

export interface KanbanBoardProps<T = any> {
  columns: KanbanColumn<T>[];
  onMove?: (event: KanbanMoveEvent<T>) => void;
  renderCard: (item: T) => ReactNode;
  getItemId: (item: T) => string;
}

interface SortableCardProps {
  id: string;
  children: ReactNode;
}

function SortableCard({ id, children }: SortableCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
}

export function KanbanBoard<T>({
  columns,
  onMove,
  renderCard,
  getItemId,
}: KanbanBoardProps<T>) {
  const [activeItem, setActiveItem] = useState<T | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const findColumnAndIndex = useCallback(
    (itemId: string): { column: KanbanColumn<T>; index: number } | null => {
      for (const col of columns) {
        const index = col.items.findIndex((item) => getItemId(item) === itemId);
        if (index !== -1) return { column: col, index };
      }
      // Check if itemId is a column id (droppable container)
      const col = columns.find((c) => c.id === itemId);
      if (col) return { column: col, index: col.items.length };
      return null;
    },
    [columns, getItemId]
  );

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      const result = findColumnAndIndex(String(event.active.id));
      if (result) {
        setActiveItem(result.column.items[result.index] ?? null);
      }
    },
    [findColumnAndIndex]
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      setActiveItem(null);
      const { active, over } = event;
      if (!over) return;

      const from = findColumnAndIndex(String(active.id));
      if (!from) return;

      const to = findColumnAndIndex(String(over.id));
      if (!to) return;

      if (from.column.id === to.column.id && from.index === to.index) return;

      onMove?.({
        item: from.column.items[from.index]!,
        fromColumnId: from.column.id,
        toColumnId: to.column.id,
        fromIndex: from.index,
        toIndex: to.index,
      });
    },
    [findColumnAndIndex, onMove]
  );

  return (
    <div className={styles.host}>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className={styles.board}>
          {columns.map((column) => (
            <div className={styles.column} key={column.id}>
              <div className={styles.columnHeader}>
                <span className={styles.columnTitle}>{column.title}</span>
                <span className={styles.columnCount}>
                  {column.items.length}
                </span>
              </div>
              <SortableContext
                id={column.id}
                items={column.items.map(getItemId)}
                strategy={verticalListSortingStrategy}
              >
                <div className={styles.columnItems}>
                  {column.items.map((item) => (
                    <SortableCard
                      key={getItemId(item)}
                      id={getItemId(item)}
                    >
                      {renderCard(item)}
                    </SortableCard>
                  ))}
                </div>
              </SortableContext>
            </div>
          ))}
        </div>

        <DragOverlay>
          {activeItem ? (
            <div className={styles.dragging}>{renderCard(activeItem)}</div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
