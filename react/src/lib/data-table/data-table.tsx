import { useState, useCallback, useMemo, type ReactNode } from 'react';
import styles from './data-table.module.scss';

export interface ColumnDef<T = any> {
  key: string;
  header: string;
  sortable?: boolean;
  width?: string;
  render?: (value: any, row: T) => ReactNode;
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

export interface DataTableProps<T extends Record<string, any> = Record<string, any>> {
  columns: ColumnDef<T>[];
  data: T[];
  selectable?: boolean;
  pagination?: PageState | null;
  sort?: SortState | null;
  emptyText?: string;
  trackBy?: (item: T) => any;
  onSort?: (sort: SortState) => void;
  onSelectionChange?: (selectedIndices: Set<number>) => void;
  onRowClick?: (row: T) => void;
  onPageChange?: (page: number) => void;
}

export function DataTable<T extends Record<string, any> = Record<string, any>>({
  columns,
  data,
  selectable = false,
  pagination = null,
  sort = null,
  emptyText = 'Brak danych',
  trackBy,
  onSort,
  onSelectionChange,
  onRowClick,
  onPageChange,
}: DataTableProps<T>) {
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());

  const allSelected = useMemo(
    () => data.length > 0 && selectedRows.size === data.length,
    [data.length, selectedRows.size]
  );

  const someSelected = useMemo(
    () => selectedRows.size > 0 && selectedRows.size < data.length,
    [data.length, selectedRows.size]
  );

  const paginationStart = useMemo(() => {
    if (!pagination) return 0;
    return (pagination.page - 1) * pagination.pageSize + 1;
  }, [pagination]);

  const paginationEnd = useMemo(() => {
    if (!pagination) return 0;
    return Math.min(pagination.page * pagination.pageSize, pagination.total);
  }, [pagination]);

  const toggleSort = useCallback(
    (key: string) => {
      const direction =
        sort?.key === key && sort.direction === 'asc' ? 'desc' : 'asc';
      onSort?.({ key, direction });
    },
    [sort, onSort]
  );

  const toggleRow = useCallback(
    (index: number) => {
      setSelectedRows((prev) => {
        const next = new Set(prev);
        if (next.has(index)) {
          next.delete(index);
        } else {
          next.add(index);
        }
        onSelectionChange?.(next);
        return next;
      });
    },
    [onSelectionChange]
  );

  const toggleAll = useCallback(() => {
    setSelectedRows(() => {
      if (allSelected) {
        const next = new Set<number>();
        onSelectionChange?.(next);
        return next;
      } else {
        const next = new Set(data.map((_, i) => i));
        onSelectionChange?.(next);
        return next;
      }
    });
  }, [allSelected, data, onSelectionChange]);

  return (
    <div className={styles.host}>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead className={styles.thead}>
            <tr>
              {selectable && (
                <th className={`${styles.th} ${styles.selectCell}`}>
                  <input
                    type="checkbox"
                    checked={allSelected}
                    ref={(el) => {
                      if (el) el.indeterminate = someSelected;
                    }}
                    onChange={toggleAll}
                  />
                </th>
              )}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`${styles.th} ${col.sortable ? styles.thSortable : ''}`}
                  style={col.width ? { width: col.width } : undefined}
                  onClick={() => col.sortable && toggleSort(col.key)}
                >
                  {col.header}
                  {col.sortable && (
                    <span
                      className={`${styles.sortIcon} ${sort?.key === col.key ? styles.sortIconActive : ''}`}
                    >
                      {sort?.key === col.key
                        ? sort.direction === 'asc'
                          ? '\u2191'
                          : '\u2193'
                        : '\u2195'}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 && (
              <tr className={styles.emptyRow}>
                <td
                  className={styles.td}
                  colSpan={columns.length + (selectable ? 1 : 0)}
                >
                  {emptyText}
                </td>
              </tr>
            )}
            {data.map((row, i) => (
              <tr
                key={trackBy ? trackBy(row) : i}
                className={styles.row}
                onClick={() => onRowClick?.(row)}
              >
                {selectable && (
                  <td
                    className={`${styles.td} ${styles.selectCell}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="checkbox"
                      checked={selectedRows.has(i)}
                      onChange={() => toggleRow(i)}
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key} className={styles.td}>
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {pagination && (
          <div className={styles.pagination}>
            <span>
              {paginationStart}-{paginationEnd} z {pagination.total}
            </span>
            <div className={styles.paginationButtons}>
              <button
                className={styles.paginationBtn}
                disabled={pagination.page <= 1}
                onClick={() => onPageChange?.(pagination.page - 1)}
              >
                &lt;
              </button>
              <button
                className={styles.paginationBtn}
                disabled={paginationEnd >= pagination.total}
                onClick={() => onPageChange?.(pagination.page + 1)}
              >
                &gt;
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
