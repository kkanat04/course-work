import { ArrowDownRight, ArrowUpRight, Boxes, Coins, Factory, PackageCheck, ShoppingBag, Sparkles, Store } from 'lucide-react';
import { Badge } from '../components/Badge';
import { DataTable } from '../components/DataTable';
import { PageIntro } from '../components/PageIntro';
import { StatCard } from '../components/StatCard';
import type { Budget, Employee, Product, ProductSale, RawMaterial, RawMaterialPurchase } from '../types';
import { formatCurrency, formatDate, formatNumber } from '../utils/formatters';

interface DashboardPageProps {
  budget: Budget;
  employees: Employee[];
  products: Product[];
  purchases: RawMaterialPurchase[];
  rawMaterials: RawMaterial[];
  sales: ProductSale[];
}

export const DashboardPage = ({ budget, employees, products, purchases, rawMaterials, sales }: DashboardPageProps) => {
  const rawTotal = rawMaterials.reduce((sum, material) => sum + material.amount, 0);
  const productTotal = products.reduce((sum, product) => sum + product.amount, 0);
  const latestPurchases = [...purchases].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const latestSales = [...sales].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const operations = [
    ...purchases.map((purchase) => ({ amount: purchase.amount, date: purchase.date, type: 'Закупка' as const })),
    ...sales.map((sale) => ({ amount: sale.amount, date: sale.date, type: 'Продажа' as const })),
  ]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-9);
  const maxOperation = Math.max(...operations.map((operation) => operation.amount), 1);

  const productName = (id: number) => products.find((product) => product.id === id)?.name ?? 'Продукция';
  const rawMaterialName = (id: number) => rawMaterials.find((material) => material.id === id)?.name ?? 'Сырьё';
  const employeeName = (id: number) => employees.find((employee) => employee.id === id)?.fullName ?? 'Сотрудник';

  return (
    <>
      <PageIntro
        description="Единая витрина движения средств и материалов для производства хайлайтеров: от бюджета до продаж."
        eyebrow="Lumiere ERP"
        title="Главная панель"
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
        <StatCard accent="gold" icon={<Coins size={21} />} label="Текущий бюджет" meta="Доступно для закупок" value={formatCurrency(budget.amount)} />
        <StatCard accent="rose" icon={<Boxes size={21} />} label="Видов сырья" meta="Склад активных материалов" value={String(rawMaterials.length)} />
        <StatCard accent="violet" icon={<PackageCheck size={21} />} label="Видов продукции" meta="Линейка хайлайтеров" value={String(products.length)} />
        <StatCard accent="green" icon={<Store size={21} />} label="Сумма сырья" meta="Материальные средства" value={formatCurrency(rawTotal)} />
        <StatCard accent="gold" icon={<ShoppingBag size={21} />} label="Сумма продукции" meta="Готовая продукция на складе" value={formatCurrency(productTotal)} />
      </div>

      <section className="mt-6 grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-[0_18px_60px_rgba(119,92,104,0.12)] backdrop-blur-xl">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold text-[#3f3038]">Динамика операций</h3>
              <p className="mt-1 text-sm text-[#94838b]">Продажи пополняют бюджет, закупки уменьшают доступный остаток.</p>
            </div>
            <Badge tone="violet">SQL Server</Badge>
          </div>
          <div className="flex h-64 items-end gap-3 rounded-lg border border-[#f0e2d9] bg-gradient-to-b from-white/50 to-[#fff7f0]/70 px-4 py-5">
            {operations.map((operation, index) => {
              const height = Math.max(22, (operation.amount / maxOperation) * 190);
              const isSale = operation.type === 'Продажа';

              return (
                <div className="flex min-w-0 flex-1 flex-col items-center gap-2" key={`${operation.type}-${operation.date}-${index}`}>
                  <div
                    className={`w-full rounded-lg transition hover:opacity-80 ${
                      isSale
                        ? 'bg-gradient-to-t from-[#7dbb8b] to-[#dff5e5]'
                        : 'bg-gradient-to-t from-[#c48b62] to-[#ffe5c9]'
                    }`}
                    style={{ height }}
                    title={`${operation.type}: ${formatCurrency(operation.amount)}`}
                  />
                  <span className="text-[11px] font-semibold text-[#927f87]">{formatDate(operation.date).slice(0, 6)}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-[0_18px_60px_rgba(119,92,104,0.12)] backdrop-blur-xl">
          <div className="mb-5 flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#fff5e5] text-[#b47a4d]">
              <Sparkles size={18} />
            </div>
            <div>
              <h3 className="font-semibold text-[#3f3038]">Бизнес-процесс</h3>
              <p className="text-sm text-[#94838b]">Визуальная цепочка лабораторной</p>
            </div>
          </div>
          <div className="grid gap-3">
            {[
              { icon: <Coins size={18} />, text: 'Бюджет', tone: 'champagne' },
              { icon: <ArrowDownRight size={18} />, text: 'Закупка сырья', tone: 'rose' },
              { icon: <Factory size={18} />, text: 'Производство хайлайтеров', tone: 'violet' },
              { icon: <ArrowUpRight size={18} />, text: 'Продажа продукции', tone: 'green' },
              { icon: <Coins size={18} />, text: 'Увеличение бюджета', tone: 'champagne' },
            ].map((step, index) => (
              <div className="flex items-center gap-3 rounded-lg border border-[#f0e2d9] bg-white/60 p-3" key={step.text}>
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#fff8ef] text-[#a66f42]">{step.icon}</div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#4b3d44]">{step.text}</p>
                  <p className="text-xs text-[#9a8890]">Шаг {index + 1}</p>
                </div>
                <Badge tone={step.tone as 'champagne' | 'rose' | 'violet' | 'green'}>active</Badge>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-5 xl:grid-cols-2">
        <DataTable
          columns={[
            { header: 'Сырьё', render: (row) => rawMaterialName(row.rawMaterialId), searchValue: (row) => rawMaterialName(row.rawMaterialId) },
            { header: 'Кол-во', render: (row) => formatNumber(row.quantity) },
            { header: 'Сумма', render: (row) => formatCurrency(row.amount) },
            { header: 'Дата', render: (row) => formatDate(row.date) },
            { header: 'Сотрудник', render: (row) => employeeName(row.employeeId), searchValue: (row) => employeeName(row.employeeId) },
          ]}
          rows={latestPurchases}
          searchPlaceholder="Поиск в последних закупках..."
          title="Последние закупки"
        />
        <DataTable
          columns={[
            { header: 'Продукция', render: (row) => productName(row.productId), searchValue: (row) => productName(row.productId) },
            { header: 'Кол-во', render: (row) => formatNumber(row.quantity) },
            { header: 'Выручка', render: (row) => formatCurrency(row.amount) },
            { header: 'Дата', render: (row) => formatDate(row.date) },
            { header: 'Сотрудник', render: (row) => employeeName(row.employeeId), searchValue: (row) => employeeName(row.employeeId) },
          ]}
          rows={latestSales}
          searchPlaceholder="Поиск в последних продажах..."
          title="Последние продажи"
        />
      </section>
    </>
  );
};
