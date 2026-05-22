import type { ReactNode } from 'react';
import { Coins, PackageCheck, ReceiptText, ShoppingBag, Store } from 'lucide-react';
import { Badge } from '../components/Badge';
import { PageIntro } from '../components/PageIntro';
import { ReportCard } from '../components/ReportCard';
import { StatCard } from '../components/StatCard';
import type { Budget, Employee, Product, ProductSale, RawMaterial, RawMaterialPurchase } from '../types';
import { formatCurrency, formatDate, formatNumber } from '../utils/formatters';

interface ReportsPageProps {
  budget: Budget;
  employees: Employee[];
  notify: (type: 'success' | 'error' | 'info', title: string, description?: string) => void;
  products: Product[];
  purchases: RawMaterialPurchase[];
  rawMaterials: RawMaterial[];
  sales: ProductSale[];
}

interface ReportTableProps {
  columns: string[];
  rows: ReactNode[][];
}

const ReportTable = ({ columns, rows }: ReportTableProps) => (
  <div className="overflow-x-auto rounded-lg border border-[#efe2da] bg-white/60">
    <table className="w-full min-w-[620px] text-left text-sm">
      <thead>
        <tr className="bg-[#fbf4ed] text-xs uppercase text-[#8b7780]">
          {columns.map((column) => (
            <th className="px-4 py-3 font-semibold" key={column}>
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr className="border-t border-[#f1e4dc]" key={rowIndex}>
            {row.map((cell, cellIndex) => (
              <td className="px-4 py-3 text-[#57474e]" key={cellIndex}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const ReportsPage = ({ budget, employees, notify, products, purchases, rawMaterials, sales }: ReportsPageProps) => {
  const rawTotal = rawMaterials.reduce((sum, material) => sum + material.amount, 0);
  const productTotal = products.reduce((sum, product) => sum + product.amount, 0);
  const purchaseTotal = purchases.reduce((sum, purchase) => sum + purchase.amount, 0);
  const salesTotal = sales.reduce((sum, sale) => sum + sale.amount, 0);
  const employeeName = (id: number) => employees.find((employee) => employee.id === id)?.fullName ?? 'Сотрудник';
  const rawMaterialName = (id: number) => rawMaterials.find((material) => material.id === id)?.name ?? 'Сырьё';
  const productName = (id: number) => products.find((product) => product.id === id)?.name ?? 'Продукция';
  const exportStub = (format: 'PDF' | 'Excel') =>
    notify('info', `Экспорт ${format}`, 'Это UI-заглушка: реальный экспорт не подключён по условиям frontend-версии.');

  return (
    <>
      <PageIntro
        description="Сводные frontend-отчёты по закупкам, продажам, остаткам сырья, готовой продукции и бюджету."
        title="Отчёты"
      />

      <div className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard accent="rose" icon={<ReceiptText size={21} />} label="Закупки сырья" value={formatCurrency(purchaseTotal)} />
        <StatCard accent="green" icon={<ShoppingBag size={21} />} label="Продажи продукции" value={formatCurrency(salesTotal)} />
        <StatCard accent="gold" icon={<Store size={21} />} label="Остатки сырья" value={formatCurrency(rawTotal)} />
        <StatCard accent="violet" icon={<PackageCheck size={21} />} label="Остатки продукции" value={formatCurrency(productTotal)} />
      </div>

      <div className="grid gap-5">
        <ReportCard onExport={exportStub} title="Отчёт по закупкам сырья">
          <ReportTable
            columns={['ID', 'Сырьё', 'Количество', 'Сумма', 'Дата', 'Сотрудник']}
            rows={purchases.map((purchase) => [
              purchase.id,
              <Badge tone="rose">{rawMaterialName(purchase.rawMaterialId)}</Badge>,
              formatNumber(purchase.quantity),
              formatCurrency(purchase.amount),
              formatDate(purchase.date),
              employeeName(purchase.employeeId),
            ])}
          />
        </ReportCard>

        <ReportCard onExport={exportStub} title="Отчёт по продажам продукции">
          <ReportTable
            columns={['ID', 'Продукция', 'Количество', 'Сумма', 'Дата', 'Сотрудник']}
            rows={sales.map((sale) => [
              sale.id,
              <Badge tone="violet">{productName(sale.productId)}</Badge>,
              formatNumber(sale.quantity),
              formatCurrency(sale.amount),
              formatDate(sale.date),
              employeeName(sale.employeeId),
            ])}
          />
        </ReportCard>

        <ReportCard onExport={exportStub} title="Отчёт по остаткам сырья">
          <ReportTable
            columns={['ID', 'Наименование', 'Количество', 'Сумма']}
            rows={rawMaterials.map((material) => [material.id, material.name, formatNumber(material.quantity), formatCurrency(material.amount)])}
          />
        </ReportCard>

        <ReportCard onExport={exportStub} title="Отчёт по остаткам готовой продукции">
          <ReportTable
            columns={['ID', 'Наименование', 'Количество', 'Сумма']}
            rows={products.map((product) => [product.id, product.name, formatNumber(product.quantity), formatCurrency(product.amount)])}
          />
        </ReportCard>

        <ReportCard onExport={exportStub} title="Отчёт по бюджету">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-[#efe2da] bg-white/60 p-4">
              <p className="text-sm text-[#8d7b83]">Текущий бюджет</p>
              <p className="mt-1 text-xl font-semibold text-[#3f3038]">{formatCurrency(budget.amount)}</p>
            </div>
            <div className="rounded-lg border border-[#efe2da] bg-white/60 p-4">
              <p className="text-sm text-[#8d7b83]">Сумма закупок</p>
              <p className="mt-1 text-xl font-semibold text-[#3f3038]">{formatCurrency(purchaseTotal)}</p>
            </div>
            <div className="rounded-lg border border-[#efe2da] bg-white/60 p-4">
              <p className="text-sm text-[#8d7b83]">Сумма продаж</p>
              <p className="mt-1 text-xl font-semibold text-[#3f3038]">{formatCurrency(salesTotal)}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-[#7c6972]">
            <Coins size={17} />
            Финансовый поток: закупки уменьшают бюджет, продажи увеличивают бюджет.
          </div>
        </ReportCard>
      </div>
    </>
  );
};
