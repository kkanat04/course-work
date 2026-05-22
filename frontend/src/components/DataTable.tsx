import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Inbox, Search } from 'lucide-react';
import type { Column } from '../types';
import { Button } from './Button';

interface DataTableProps<T extends { id: number }> {
  actions?: (row: T) => ReactNode;
  columns: Column<T>[];
  emptyText?: string;
  getRowTone?: (row: T) => string;
  rows: T[];
  searchPlaceholder?: string;
  title?: string;
}

export const DataTable = <T extends { id: number }>({
  actions,
  columns,
  emptyText = 'Нет данных для отображения',
  getRowTone,
  rows,
  searchPlaceholder = 'Поиск по таблице...',
  title,
}: DataTableProps<T>) => {
  const [query, setQuery] = useState('');

  const filteredRows = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return rows;
    }

    return rows.filter((row) =>
      columns.some((column) => (column.searchValue?.(row) ?? String(column.render(row))).toLowerCase().includes(normalized)),
    );
  }, [columns, query, rows]);

  return (
    <div className="overflow-hidden rounded-lg border border-white/70 bg-white/70 shadow-[0_18px_60px_rgba(119,92,104,0.12)] backdrop-blur-xl">
      <div className="flex flex-col gap-3 border-b border-[#f0e4dc] px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          {title ? <h3 className="font-semibold text-[#3f3038]">{title}</h3> : null}
          <p className="text-sm text-[#97868d]">Записей: {filteredRows.length}</p>
        </div>
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#b09ca5]" size={17} />
          <input
            className="min-h-10 w-full rounded-lg border border-[#ead9cf] bg-white/80 pl-9 pr-3 text-sm outline-none transition placeholder:text-[#b8a8af] focus:border-[#d4a167] focus:ring-4 focus:ring-[#f6dec5]/70"
            onChange={(event) => setQuery(event.target.value)}
            placeholder={searchPlaceholder}
            value={query}
          />
        </div>
      </div>

      {filteredRows.length === 0 ? (
        <div className="grid place-items-center gap-3 px-6 py-14 text-center">
          <div className="grid h-14 w-14 place-items-center rounded-lg border border-[#ead9cf] bg-[#fff8ef] text-[#b9865e]">
            <Inbox size={24} />
          </div>
          <div>
            <p className="font-semibold text-[#4b3b42]">{emptyText}</p>
            <p className="mt-1 text-sm text-[#998991]">Добавьте запись или измените фильтр поиска.</p>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#fbf4ed]/70 text-xs uppercase text-[#8b7780]">
                {columns.map((column) => (
                  <th className={`px-4 py-3 font-semibold ${column.className ?? ''}`} key={column.header}>
                    {column.header}
                  </th>
                ))}
                {actions ? <th className="px-4 py-3 text-right font-semibold">Действия</th> : null}
              </tr>
            </thead>
            <motion.tbody>
              {filteredRows.map((row) => (
                <motion.tr
                  className={`border-t border-[#f2e7df] transition hover:bg-white/80 ${getRowTone?.(row) ?? ''}`}
                  initial={{ opacity: 0, y: 8 }}
                  key={row.id}
                >
                  {columns.map((column) => (
                    <td className={`px-4 py-3 align-middle text-[#57474e] ${column.className ?? ''}`} key={column.header}>
                      {column.render(row)}
                    </td>
                  ))}
                  {actions ? <td className="px-4 py-3 text-right">{actions(row)}</td> : null}
                </motion.tr>
              ))}
            </motion.tbody>
          </table>
        </div>
      )}

      {rows.length > 0 && filteredRows.length === 0 ? (
        <div className="border-t border-[#f0e4dc] px-4 py-3">
          <Button onClick={() => setQuery('')} variant="ghost">
            Сбросить поиск
          </Button>
        </div>
      ) : null}
    </div>
  );
};
