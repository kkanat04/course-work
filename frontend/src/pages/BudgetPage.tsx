import { useState, type FormEvent, type ReactNode } from 'react';
import { Coins, Pencil, ShieldCheck, TrendingUp } from 'lucide-react';
import { Button } from '../components/Button';
import { DataTable } from '../components/DataTable';
import { FormInput } from '../components/FormControls';
import { Modal } from '../components/Modal';
import { PageIntro } from '../components/PageIntro';
import type { Budget, ProductSale, RawMaterialPurchase, ToastType } from '../types';
import { formatCurrency } from '../utils/formatters';

interface BudgetPageProps {
  budget: Budget;
  notify: (type: ToastType, title: string, description?: string) => void;
  onUpdate: (amount: number) => Promise<void>;
  purchases: RawMaterialPurchase[];
  sales: ProductSale[];
}

interface SummaryCardProps {
  icon: ReactNode;
  label: string;
  toneClassName: string;
  value: string;
}

const SummaryCard = ({ icon, label, toneClassName, value }: SummaryCardProps) => (
  <div className="rounded-lg border border-white/70 bg-white/70 p-6 shadow-[0_18px_60px_rgba(119,92,104,0.12)] backdrop-blur-xl">
    <div className="flex items-center gap-3">
      <div className={`grid h-12 w-12 place-items-center rounded-lg ${toneClassName}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-[#8d7b83]">{label}</p>
        <p className="text-2xl font-semibold text-[#3f3038]">{value}</p>
      </div>
    </div>
  </div>
);

export const BudgetPage = ({ budget, notify, onUpdate, purchases, sales }: BudgetPageProps) => {
  const [amount, setAmount] = useState(String(budget.amount));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const purchaseTotal = purchases.reduce((sum, purchase) => sum + purchase.amount, 0);
  const salesTotal = sales.reduce((sum, sale) => sum + sale.amount, 0);

  const openEditModal = () => {
    setAmount(String(budget.amount));
    setIsModalOpen(true);
  };

  const submitBudget = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setIsSaving(true);
      await onUpdate(Number(amount));
      setIsModalOpen(false);
      notify('success', 'Бюджет обновлён');
    } catch (error) {
      notify('error', 'Ошибка обновления бюджета', error instanceof Error ? error.message : String(error));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <PageIntro
        actions={
          <Button icon={<Pencil size={16} />} onClick={openEditModal}>
            Изменить бюджет
          </Button>
        }
        description="Финансовая карточка используется в проверках закупки сырья и обновляется после операций продажи."
        title="Бюджет"
      />

      <div className="mb-6 grid gap-4 lg:grid-cols-3">
        <SummaryCard
          icon={<Coins size={22} />}
          label="Сумма бюджета"
          toneClassName="bg-[#fff6df] text-[#a57432]"
          value={formatCurrency(budget.amount)}
        />
        <SummaryCard
          icon={<ShieldCheck size={22} />}
          label="Всего закупок"
          toneClassName="bg-[#fff0f3] text-[#b36b72]"
          value={formatCurrency(purchaseTotal)}
        />
        <SummaryCard
          icon={<TrendingUp size={22} />}
          label="Всего продаж"
          toneClassName="bg-[#effaf2] text-[#4f8b64]"
          value={formatCurrency(salesTotal)}
        />
      </div>

      <DataTable
        actions={() => (
          <Button icon={<Pencil size={15} />} onClick={openEditModal} variant="secondary">
            Редактировать
          </Button>
        )}
        columns={[
          { header: 'ID', render: (row) => row.id },
          { header: 'Сумма бюджета', render: (row) => formatCurrency(row.amount) },
        ]}
        rows={[budget]}
        title="Таблица бюджета"
      />

      <Modal
        description="Изменение отправляется в backend API и сохраняется в SQL Server."
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Редактировать бюджет"
      >
        <form className="grid gap-4" onSubmit={submitBudget}>
          <FormInput
            label="Сумма бюджета"
            min={0}
            onChange={(event) => setAmount(event.target.value)}
            required
            step="0.01"
            type="number"
            value={amount}
          />
          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
            <Button onClick={() => setIsModalOpen(false)} variant="secondary">
              Отмена
            </Button>
            <Button type="submit">
              {isSaving ? 'Сохранение...' : 'Сохранить бюджет'}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
};
