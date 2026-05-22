import { useState, type FormEvent } from 'react';
import { BadgeDollarSign, Coins, Plus, Store, TrendingUp } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { DataTable } from '../components/DataTable';
import { FormInput, SelectInput } from '../components/FormControls';
import { Modal } from '../components/Modal';
import { PageIntro } from '../components/PageIntro';
import type { Budget, Employee, Product, ProductSale, SelectOption } from '../types';
import { formatCurrency, formatDate, formatNumber } from '../utils/formatters';

interface SalesPageProps {
  budget: Budget;
  employees: Employee[];
  notify: (type: 'success' | 'error' | 'info', title: string, description?: string) => void;
  onCreate: (sale: Omit<ProductSale, 'id'>) => Promise<void>;
  products: Product[];
  sales: ProductSale[];
}

interface SaleDraft {
  amount: string;
  date: string;
  employeeId: string;
  productId: string;
  quantity: string;
}

const today = new Date().toISOString().slice(0, 10);

const createDraft = (products: Product[], employees: Employee[]): SaleDraft => ({
  amount: '',
  date: today,
  employeeId: String(employees[0]?.id ?? ''),
  productId: String(products[0]?.id ?? ''),
  quantity: '',
});

export const SalesPage = ({ budget, employees, notify, onCreate, products, sales }: SalesPageProps) => {
  const [draft, setDraft] = useState<SaleDraft>(() => createDraft(products, employees));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const productOptions: SelectOption[] = products.map((product) => ({ value: String(product.id), label: product.name }));
  const employeeOptions: SelectOption[] = employees.map((employee) => ({ value: String(employee.id), label: employee.fullName }));
  const productName = (id: number) => products.find((product) => product.id === id)?.name ?? 'Продукция';
  const employeeName = (id: number) => employees.find((employee) => employee.id === id)?.fullName ?? 'Сотрудник';

  const openCreate = () => {
    setDraft(createDraft(products, employees));
    setIsModalOpen(true);
  };

  const submitSale = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setIsSaving(true);
      await onCreate({
        amount: Number(draft.amount),
        date: draft.date,
        employeeId: Number(draft.employeeId),
        productId: Number(draft.productId),
        quantity: Number(draft.quantity),
      });
      setIsModalOpen(false);
      notify('success', 'Продажа продукции успешно добавлена');
    } catch (error) {
      notify('error', 'Ошибка продажи продукции', error instanceof Error ? error.message : String(error));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <PageIntro
        actions={
          <Button icon={<Plus size={16} />} onClick={openCreate}>
            Добавить продажу
          </Button>
        }
        description="Продажа проводится через backend API и SQL Server. После успеха бюджет и остатки продукции перечитываются из базы."
        title="Продажа продукции"
      />

      <div className="mb-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-[0_18px_60px_rgba(119,92,104,0.12)] backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#effaf2] text-[#4f8b64]">
              <TrendingUp size={20} />
            </div>
            <div>
              <p className="text-sm text-[#8d7b83]">Выручка продаж</p>
              <p className="text-2xl font-semibold text-[#3f3038]">{formatCurrency(sales.reduce((sum, sale) => sum + sale.amount, 0))}</p>
            </div>
          </div>
        </div>
        <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-[0_18px_60px_rgba(119,92,104,0.12)] backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#fff6df] text-[#a57432]">
              <Coins size={20} />
            </div>
            <div>
              <p className="text-sm text-[#8d7b83]">Текущий бюджет</p>
              <p className="text-2xl font-semibold text-[#3f3038]">{formatCurrency(budget.amount)}</p>
            </div>
          </div>
        </div>
        <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-[0_18px_60px_rgba(119,92,104,0.12)] backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#f4efff] text-[#7b5cc7]">
              <Store size={20} />
            </div>
            <div>
              <p className="text-sm text-[#8d7b83]">Остаток продукции</p>
              <p className="font-semibold text-[#3f3038]">{formatNumber(products.reduce((sum, product) => sum + product.quantity, 0))} ед.</p>
            </div>
          </div>
        </div>
      </div>

      <DataTable
        columns={[
          { header: 'ID', render: (sale) => sale.id },
          {
            header: 'Продукция',
            render: (sale) => <Badge tone="violet">{productName(sale.productId)}</Badge>,
            searchValue: (sale) => productName(sale.productId),
          },
          { header: 'Количество', render: (sale) => formatNumber(sale.quantity) },
          { header: 'Сумма', render: (sale) => formatCurrency(sale.amount) },
          { header: 'Дата', render: (sale) => formatDate(sale.date) },
          { header: 'Сотрудник', render: (sale) => employeeName(sale.employeeId), searchValue: (sale) => employeeName(sale.employeeId) },
        ]}
        emptyText="Продажи продукции ещё не добавлены"
        rows={sales}
        searchPlaceholder="Искать продукцию, сотрудника или дату..."
        title="Таблица продаж продукции"
      />

      <Modal
        description="Операция будет выполнена на backend и сохранена в SQL Server."
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Новая продажа продукции"
      >
        <form className="grid gap-4" onSubmit={submitSale}>
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectInput
              label="Продукция"
              onChange={(event) => setDraft((current) => ({ ...current, productId: event.target.value }))}
              options={productOptions}
              required
              value={draft.productId}
            />
            <SelectInput
              label="Сотрудник"
              onChange={(event) => setDraft((current) => ({ ...current, employeeId: event.target.value }))}
              options={employeeOptions}
              required
              value={draft.employeeId}
            />
            <FormInput
              label="Количество"
              min={1}
              onChange={(event) => setDraft((current) => ({ ...current, quantity: event.target.value }))}
              required
              step="1"
              type="number"
              value={draft.quantity}
            />
            <FormInput
              label="Сумма"
              min={0.01}
              onChange={(event) => setDraft((current) => ({ ...current, amount: event.target.value }))}
              required
              step="0.01"
              type="number"
              value={draft.amount}
            />
            <FormInput
              label="Дата"
              onChange={(event) => setDraft((current) => ({ ...current, date: event.target.value }))}
              required
              type="date"
              value={draft.date}
            />
          </div>
          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
            <Button onClick={() => setIsModalOpen(false)} variant="secondary">
              Отмена
            </Button>
            <Button icon={<BadgeDollarSign size={16} />} type="submit">
              {isSaving ? 'Сохранение...' : 'Провести продажу'}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
};
