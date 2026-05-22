import { useState, type FormEvent } from 'react';
import { Coins, PackagePlus, Plus, ShieldCheck } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { DataTable } from '../components/DataTable';
import { FormInput, SelectInput } from '../components/FormControls';
import { Modal } from '../components/Modal';
import { PageIntro } from '../components/PageIntro';
import type { Budget, Employee, RawMaterial, RawMaterialPurchase, SelectOption } from '../types';
import { formatCurrency, formatDate, formatNumber } from '../utils/formatters';

interface PurchasesPageProps {
  budget: Budget;
  employees: Employee[];
  notify: (type: 'success' | 'error' | 'info', title: string, description?: string) => void;
  onCreate: (purchase: Omit<RawMaterialPurchase, 'id'>) => Promise<void>;
  purchases: RawMaterialPurchase[];
  rawMaterials: RawMaterial[];
}

interface PurchaseDraft {
  amount: string;
  date: string;
  employeeId: string;
  quantity: string;
  rawMaterialId: string;
}

const today = new Date().toISOString().slice(0, 10);

const createDraft = (rawMaterials: RawMaterial[], employees: Employee[]): PurchaseDraft => ({
  amount: '',
  date: today,
  employeeId: String(employees[0]?.id ?? ''),
  quantity: '',
  rawMaterialId: String(rawMaterials[0]?.id ?? ''),
});

export const PurchasesPage = ({ budget, employees, notify, onCreate, purchases, rawMaterials }: PurchasesPageProps) => {
  const [draft, setDraft] = useState<PurchaseDraft>(() => createDraft(rawMaterials, employees));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const materialOptions: SelectOption[] = rawMaterials.map((material) => ({ value: String(material.id), label: material.name }));
  const employeeOptions: SelectOption[] = employees.map((employee) => ({ value: String(employee.id), label: employee.fullName }));
  const rawMaterialName = (id: number) => rawMaterials.find((material) => material.id === id)?.name ?? 'Сырьё';
  const employeeName = (id: number) => employees.find((employee) => employee.id === id)?.fullName ?? 'Сотрудник';

  const openCreate = () => {
    setDraft(createDraft(rawMaterials, employees));
    setIsModalOpen(true);
  };

  const submitPurchase = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setIsSaving(true);
      await onCreate({
        amount: Number(draft.amount),
        date: draft.date,
        employeeId: Number(draft.employeeId),
        quantity: Number(draft.quantity),
        rawMaterialId: Number(draft.rawMaterialId),
      });
      setIsModalOpen(false);
      notify('success', 'Закупка сырья успешно добавлена');
    } catch (error) {
      notify('error', 'Ошибка закупки сырья', error instanceof Error ? error.message : String(error));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <PageIntro
        actions={
          <Button icon={<Plus size={16} />} onClick={openCreate}>
            Добавить закупку
          </Button>
        }
        description="Закупка проводится через backend API и хранимую процедуру SQL Server. После успеха бюджет и склад перечитываются из базы."
        title="Закупка сырья"
      />

      <div className="mb-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-[0_18px_60px_rgba(119,92,104,0.12)] backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#fff6df] text-[#a57432]">
              <Coins size={20} />
            </div>
            <div>
              <p className="text-sm text-[#8d7b83]">Доступный бюджет</p>
              <p className="text-2xl font-semibold text-[#3f3038]">{formatCurrency(budget.amount)}</p>
            </div>
          </div>
        </div>
        <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-[0_18px_60px_rgba(119,92,104,0.12)] backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#fff0f3] text-[#b36b72]">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="text-sm text-[#8d7b83]">Проверка перед INSERT</p>
              <p className="font-semibold text-[#3f3038]">Сумма закупки не больше бюджета</p>
            </div>
          </div>
        </div>
        <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-[0_18px_60px_rgba(119,92,104,0.12)] backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#f4efff] text-[#7b5cc7]">
              <PackagePlus size={20} />
            </div>
            <div>
              <p className="text-sm text-[#8d7b83]">После успешной закупки</p>
              <p className="font-semibold text-[#3f3038]">Бюджет уменьшается, сырьё увеличивается</p>
            </div>
          </div>
        </div>
      </div>

      <DataTable
        columns={[
          { header: 'ID', render: (purchase) => purchase.id },
          {
            header: 'Сырьё',
            render: (purchase) => <Badge tone="rose">{rawMaterialName(purchase.rawMaterialId)}</Badge>,
            searchValue: (purchase) => rawMaterialName(purchase.rawMaterialId),
          },
          { header: 'Количество', render: (purchase) => formatNumber(purchase.quantity) },
          { header: 'Сумма', render: (purchase) => formatCurrency(purchase.amount) },
          { header: 'Дата', render: (purchase) => formatDate(purchase.date) },
          {
            header: 'Сотрудник',
            render: (purchase) => employeeName(purchase.employeeId),
            searchValue: (purchase) => employeeName(purchase.employeeId),
          },
        ]}
        emptyText="Закупки сырья ещё не проводились"
        rows={purchases}
        searchPlaceholder="Искать сырьё, сотрудника или дату..."
        title="Таблица закупок сырья"
      />

      <Modal
        description="Операция будет выполнена на backend и сохранена в SQL Server."
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Новая закупка сырья"
      >
        <form className="grid gap-4" onSubmit={submitPurchase}>
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectInput
              label="Сырьё"
              onChange={(event) => setDraft((current) => ({ ...current, rawMaterialId: event.target.value }))}
              options={materialOptions}
              required
              value={draft.rawMaterialId}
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
              min={0.01}
              onChange={(event) => setDraft((current) => ({ ...current, quantity: event.target.value }))}
              required
              step="0.01"
              type="number"
              value={draft.quantity}
            />
            <FormInput
              hint={`Доступно: ${formatCurrency(budget.amount)}`}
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
            <Button type="submit">{isSaving ? 'Сохранение...' : 'Выполнить закупку'}</Button>
          </div>
        </form>
      </Modal>
    </>
  );
};
