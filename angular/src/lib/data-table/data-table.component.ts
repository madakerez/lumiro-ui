import { Component, input, output, computed, signal } from '@angular/core';

export interface ColumnDef<T = any> {
  key: string;
  header: string;
  sortable?: boolean;
  width?: string;
}

export interface SortState {
  key: string;
  direction: 'asc' | 'desc';
}

export interface PageState {
  page: number;
  pageSize: number;
  total: number;
}

@Component({
  selector: 'lui-data-table',
  standalone: true,
  styles: `
    :host { display: block; }

    .table-wrapper {
      border: 1px solid var(--lui-border);
      border-radius: var(--lui-radius-lg);
      overflow: hidden;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      font-family: var(--lui-font-sans);
      font-size: var(--lui-text-sm);
    }

    thead {
      background-color: var(--lui-bg-muted);
    }

    th {
      padding: var(--lui-space-3) var(--lui-space-4);
      text-align: left;
      font-weight: var(--lui-weight-semibold);
      font-size: var(--lui-text-xs);
      color: var(--lui-fg-muted);
      text-transform: uppercase;
      letter-spacing: var(--lui-tracking-wider);
      border-bottom: 1px solid var(--lui-border);
      white-space: nowrap;
      user-select: none;
    }

    th.sortable {
      cursor: pointer;
      &:hover { color: var(--lui-fg); }
    }

    th .sort-icon {
      display: inline-block;
      margin-left: var(--lui-space-1);
      opacity: 0.4;
    }

    th .sort-icon.active {
      opacity: 1;
      color: var(--lui-color-primary);
    }

    td {
      padding: var(--lui-space-3) var(--lui-space-4);
      color: var(--lui-fg);
      border-bottom: 1px solid var(--lui-border);
      vertical-align: middle;
    }

    tbody tr {
      transition: background-color var(--lui-duration-fast) var(--lui-ease-default);
    }

    tbody tr:hover {
      background-color: var(--lui-bg-muted);
    }

    tbody tr:last-child td {
      border-bottom: none;
    }

    .select-cell {
      width: 40px;
    }

    .select-cell input[type='checkbox'] {
      cursor: pointer;
    }

    .pagination {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--lui-space-3) var(--lui-space-4);
      border-top: 1px solid var(--lui-border);
      font-size: var(--lui-text-xs);
      color: var(--lui-fg-muted);
    }

    .pagination-buttons {
      display: flex;
      gap: var(--lui-space-1);
    }

    .pagination-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: 1px solid var(--lui-border);
      border-radius: var(--lui-radius-sm);
      background: var(--lui-bg-card);
      cursor: pointer;
      font-size: var(--lui-text-xs);
      color: var(--lui-fg);
      transition: background-color var(--lui-duration-fast) var(--lui-ease-default);

      &:hover:not(:disabled) { background-color: var(--lui-bg-muted); }
      &:disabled { opacity: 0.4; cursor: not-allowed; }
    }

    .empty-row td {
      text-align: center;
      padding: var(--lui-space-12);
      color: var(--lui-fg-muted);
    }
  `,
  template: `
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            @if (selectable()) {
              <th class="select-cell">
                <input type="checkbox"
                  [checked]="allSelected()"
                  [indeterminate]="someSelected()"
                  (change)="toggleAll()" />
              </th>
            }
            @for (col of columns(); track col.key) {
              <th [class.sortable]="col.sortable" [style.width]="col.width"
                  (click)="col.sortable ? toggleSort(col.key) : null">
                {{ col.header }}
                @if (col.sortable) {
                  <span class="sort-icon" [class.active]="sort()?.key === col.key">
                    {{ sort()?.key === col.key ? (sort()?.direction === 'asc' ? '\u2191' : '\u2193') : '\u2195' }}
                  </span>
                }
              </th>
            }
          </tr>
        </thead>
        <tbody>
          @if (data().length === 0) {
            <tr class="empty-row">
              <td [attr.colspan]="columns().length + (selectable() ? 1 : 0)">
                {{ emptyText() }}
              </td>
            </tr>
          }
          @for (row of data(); track trackByFn()(row); let i = $index) {
            <tr (click)="rowClick.emit(row)">
              @if (selectable()) {
                <td class="select-cell" (click)="$event.stopPropagation()">
                  <input type="checkbox"
                    [checked]="selectedRows().has(i)"
                    (change)="toggleRow(i)" />
                </td>
              }
              @for (col of columns(); track col.key) {
                <td>{{ row[col.key] }}</td>
              }
            </tr>
          }
        </tbody>
      </table>

      @if (pagination()) {
        <div class="pagination">
          <span>
            {{ paginationStart() }}-{{ paginationEnd() }} z {{ pagination()!.total }}
          </span>
          <div class="pagination-buttons">
            <button class="pagination-btn" [disabled]="pagination()!.page <= 1"
                    (click)="pageChange.emit(pagination()!.page - 1)">&lt;</button>
            <button class="pagination-btn" [disabled]="paginationEnd() >= pagination()!.total"
                    (click)="pageChange.emit(pagination()!.page + 1)">&gt;</button>
          </div>
        </div>
      }
    </div>
  `,
})
export class LuiDataTableComponent<T extends Record<string, any> = Record<string, any>> {
  columns = input<ColumnDef[]>([]);
  data = input<T[]>([]);
  selectable = input(false);
  pagination = input<PageState | null>(null);
  sort = input<SortState | null>(null);
  emptyText = input('Brak danych');
  trackByFn = input<(item: T) => any>(() => (item: any) => item.id ?? item);

  sortChange = output<SortState>();
  selectionChange = output<Set<number>>();
  rowClick = output<T>();
  pageChange = output<number>();

  selectedRows = signal(new Set<number>());

  allSelected = computed(() => this.data().length > 0 && this.selectedRows().size === this.data().length);
  someSelected = computed(() => this.selectedRows().size > 0 && this.selectedRows().size < this.data().length);

  paginationStart = computed(() => {
    const p = this.pagination();
    return p ? (p.page - 1) * p.pageSize + 1 : 0;
  });

  paginationEnd = computed(() => {
    const p = this.pagination();
    return p ? Math.min(p.page * p.pageSize, p.total) : 0;
  });

  toggleSort(key: string) {
    const current = this.sort();
    const direction = current?.key === key && current.direction === 'asc' ? 'desc' : 'asc';
    this.sortChange.emit({ key, direction });
  }

  toggleRow(index: number) {
    this.selectedRows.update(set => {
      const next = new Set(set);
      next.has(index) ? next.delete(index) : next.add(index);
      return next;
    });
    this.selectionChange.emit(this.selectedRows());
  }

  toggleAll() {
    if (this.allSelected()) {
      this.selectedRows.set(new Set());
    } else {
      this.selectedRows.set(new Set(this.data().map((_, i) => i)));
    }
    this.selectionChange.emit(this.selectedRows());
  }
}
