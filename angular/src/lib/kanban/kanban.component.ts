import { Component, input, output } from '@angular/core';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';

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

@Component({
  selector: 'lui-kanban-board',
  standalone: true,
  imports: [DragDropModule],
  styles: `
    :host { display: block; }

    .board {
      display: flex;
      gap: var(--lui-space-4);
      overflow-x: auto;
      padding-bottom: var(--lui-space-4);
    }

    .column {
      flex: 0 0 280px;
      min-height: 200px;
      display: flex;
      flex-direction: column;
    }

    .column-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--lui-space-3) var(--lui-space-2);
      margin-bottom: var(--lui-space-2);
    }

    .column-title {
      font-family: var(--lui-font-sans);
      font-size: var(--lui-text-sm);
      font-weight: var(--lui-weight-semibold);
      color: var(--lui-fg);
    }

    .column-count {
      font-size: var(--lui-text-xs);
      color: var(--lui-fg-muted);
      background: var(--lui-bg-muted);
      padding: var(--lui-space-0-5) var(--lui-space-2);
      border-radius: var(--lui-radius-full);
    }

    .column-items {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: var(--lui-space-2);
      padding: var(--lui-space-1);
      min-height: 80px;
      border-radius: var(--lui-radius-md);
      transition: background-color var(--lui-duration-fast) var(--lui-ease-default);
    }

    .cdk-drop-list-dragging {
      background-color: var(--lui-bg-muted);
    }

    .cdk-drag-placeholder {
      background-color: var(--lui-bg-muted);
      border: 2px dashed var(--lui-border-strong);
      border-radius: var(--lui-radius-lg);
      min-height: 60px;
      opacity: 0.5;
    }

    .cdk-drag-preview {
      box-shadow: var(--lui-shadow-lg);
      border-radius: var(--lui-radius-lg);
    }

    .cdk-drag-animating {
      transition: transform 200ms var(--lui-ease-default);
    }
  `,
  template: `
    <div class="board" cdkDropListGroup>
      @for (column of columns(); track column.id) {
        <div class="column">
          <div class="column-header">
            <span class="column-title">{{ column.title }}</span>
            <span class="column-count">{{ column.items.length }}</span>
          </div>
          <div class="column-items"
               cdkDropList
               [cdkDropListData]="column"
               (cdkDropListDropped)="onDrop($event)">
            @for (item of column.items; track item; let i = $index) {
              <div cdkDrag [cdkDragData]="{ item, columnId: column.id, index: i }">
                <ng-content />
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class LuiKanbanBoardComponent<T = any> {
  columns = input<KanbanColumn<T>[]>([]);
  cardMoved = output<KanbanMoveEvent<T>>();

  onDrop(event: CdkDragDrop<KanbanColumn<T>>) {
    const fromColumn = event.previousContainer.data;
    const toColumn = event.container.data;
    const item = fromColumn.items[event.previousIndex]!;

    this.cardMoved.emit({
      item,
      fromColumnId: fromColumn.id,
      toColumnId: toColumn.id,
      fromIndex: event.previousIndex,
      toIndex: event.currentIndex,
    });
  }
}
