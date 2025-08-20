import { useMemo, useState } from "react";
import type { ChangeEvent, ReactNode } from "react";

export interface Column<T> {
  /** Must be a valid key of the row type T */
  key: keyof T;
  title: string;
  /** Enable header click to sort by this column */
  sortable?: boolean;
  /** Optional custom cell renderer */
  render?: (value: T[keyof T], row: T) => ReactNode;
}

export interface DataTableProps<T extends { id: string | number }> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

type SortDirection = "ascending" | "descending";

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [selectedRows, setSelectedRows] = useState<Set<T["id"]>>(new Set());
  const [sortConfig, setSortConfig] = useState<
    { key: keyof T; direction: SortDirection } | null
  >(null);

  const compareValues = (a: unknown, b: unknown): number => {
    // Handle null/undefined
    if (a == null && b == null) return 0;
    if (a == null) return -1;
    if (b == null) return 1;

    // Numbers
    if (typeof a === "number" && typeof b === "number") {
      return a - b;
    }
    // Dates
    if (a instanceof Date && b instanceof Date) {
      return a.getTime() - b.getTime();
    }
    // Booleans
    if (typeof a === "boolean" && typeof b === "boolean") {
      return Number(a) - Number(b);
    }
    // Default to string compare
    return String(a).localeCompare(String(b));
  };

  const sortedData = useMemo(() => {
    const items = [...data];
    if (sortConfig) {
      const { key, direction } = sortConfig;
      items.sort((a, b) => {
        const cmp = compareValues(a[key], b[key]);
        return direction === "ascending" ? cmp : -cmp;
      });
    }
    return items;
  }, [data, sortConfig]);

  const handleSort = (key: keyof T) => {
    let direction: SortDirection = "ascending";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const handleSelectRow = (id: T["id"]) => {
    const next = new Set(selectedRows);
    if (next.has(id)) next.delete(id);
    else next.add(id);

    setSelectedRows(next);
    if (onRowSelect) {
      const selectedItems = data.filter((row) => next.has(row.id));
      onRowSelect(selectedItems);
    }
  };

  const handleSelectAll = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const all = new Set<T["id"]>(data.map((r) => r.id));
      setSelectedRows(all);
      onRowSelect?.([...data]);
    } else {
      setSelectedRows(new Set());
      onRowSelect?.([]);
    }
  };

  if (loading) {
    return <div className="p-4 text-center text-gray-500">Loading data...</div>;
  }

  if (data.length === 0) {
    return <div className="p-4 text-center text-gray-500">No data available.</div>;
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full text-sm text-left text-gray-700">
        <thead className="bg-gray-50 text-xs uppercase text-gray-700">
          <tr>
            {selectable && (
              <th scope="col" className="p-4">
                <input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={data.length > 0 && selectedRows.size === data.length}
                  aria-label="Select all rows"
                />
              </th>
            )}
            {columns.map((col) => {
              const isSorted = sortConfig?.key === col.key;
              const dir = sortConfig?.direction;
              return (
                <th key={String(col.key)} scope="col" className="px-6 py-3">
                  {col.sortable ? (
                    <button
                      onClick={() => handleSort(col.key)}
                      className="flex items-center gap-1 font-bold"
                    >
                      {col.title}
                      <span aria-hidden>
                        {isSorted ? (dir === "ascending" ? "↑" : "↓") : "↕"}
                      </span>
                    </button>
                  ) : (
                    <span className="font-bold">{col.title}</span>
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row) => (
            <tr key={String(row.id)} className="bg-white border-b hover:bg-gray-50">
              {selectable && (
                <td className="w-4 p-4">
                  <input
                    type="checkbox"
                    checked={selectedRows.has(row.id)}
                    onChange={() => handleSelectRow(row.id)}
                    aria-label={`Select row ${String(row.id)}`}
                  />
                </td>
              )}
              {columns.map((col) => (
                <td key={String(col.key)} className="px-6 py-4">
                  {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
