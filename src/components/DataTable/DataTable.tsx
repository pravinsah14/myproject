import React, { useState, useMemo } from 'react';

// Prop and type definitions based on the assignment [cite: 39]
interface Column<T> {
  key: keyof T;
  title: string;
  sortable?: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

export const DataTable = <T extends { id: string | number }>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) => {
  const [selectedRows, setSelectedRows] = useState<Set<string | number>>(new Set());
  const [sortConfig, setSortConfig] = useState<{ key: keyof T; direction: 'ascending' | 'descending' } | null>(null);

  // Memoized sorting logic [cite: 34]
  const sortedData = useMemo(() => {
    let sortableItems = [...data];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [data, sortConfig]);

  const handleSort = (key: keyof T) => {
      let direction: 'ascending' | 'descending' = 'ascending';
      if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
          direction = 'descending';
      }
      setSortConfig({ key, direction });
  };

  // Row selection logic [cite: 35]
  const handleSelectRow = (id: string | number) => {
    const newSelection = new Set(selectedRows);
    if (newSelection.has(id)) {
      newSelection.delete(id);
    } else {
      newSelection.add(id);
    }
    setSelectedRows(newSelection);
    if (onRowSelect) {
        const selectedItems = data.filter(row => newSelection.has(row.id));
        onRowSelect(selectedItems);
    }
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.checked) {
          const allIds = new Set(data.map(row => row.id));
          setSelectedRows(allIds);
          if (onRowSelect) onRowSelect([...data]);
      } else {
          setSelectedRows(new Set());
          if (onRowSelect) onRowSelect([]);
      }
  };

  // Loading State [cite: 36]
  if (loading) {
    return <div className="p-4 text-center text-gray-500">Loading data...</div>;
  }

  // Empty State [cite: 37]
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
                 <input type="checkbox" onChange={handleSelectAll} checked={selectedRows.size === data.length && data.length > 0} />
              </th>
            )}
            {columns.map((col) => (
              <th key={String(col.key)} scope="col" className="px-6 py-3">
                <button onClick={() => col.sortable && handleSort(col.key)} className="flex items-center gap-1 font-bold">
                  {col.title}
                  {col.sortable && '↕'}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row) => (
            <tr key={row.id} className="bg-white border-b hover:bg-gray-50">
              {selectable && (
                <td className="w-4 p-4">
                  <input type="checkbox" checked={selectedRows.has(row.id)} onChange={() => handleSelectRow(row.id)} />
                </td>
              )}
              {columns.map((col) => (
                <td key={String(col.key)} className="px-6 py-4">
                  {String(row[col.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};