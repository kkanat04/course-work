import { useMemo, useState, type FormEvent } from 'react';
import { Factory, FlaskConical, Plus, Sparkles } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { DataTable } from '../components/DataTable';
import { FormInput, SelectInput } from '../components/FormControls';
import { Modal } from '../components/Modal';
import { PageIntro } from '../components/PageIntro';
import type { Employee, Ingredient, Product, ProductManufacturing, RawMaterial, SelectOption } from '../types';
import { formatDate, formatNumber } from '../utils/formatters';

interface ManufacturingPageProps {
  employees: Employee[];
  ingredients: Ingredient[];
  manufacturing: ProductManufacturing[];
  notify: (type: 'success' | 'error' | 'info', title: string, description?: string) => void;
  onCreate: (record: Omit<ProductManufacturing, 'id'>) => Promise<void>;
  products: Product[];
  rawMaterials: RawMaterial[];
}

interface ManufacturingDraft {
  date: string;
  employeeId: string;
  productId: string;
  quantity: string;
}

const today = new Date().toISOString().slice(0, 10);

const createDraft = (products: Product[], employees: Employee[]): ManufacturingDraft => ({
  date: today,
  employeeId: String(employees[0]?.id ?? ''),
  productId: String(products[0]?.id ?? ''),
  quantity: '',
});

export const ManufacturingPage = ({
  employees,
  ingredients,
  manufacturing,
  notify,
  onCreate,
  products,
  rawMaterials,
}: ManufacturingPageProps) => {
  const [draft, setDraft] = useState<ManufacturingDraft>(() => createDraft(products, employees));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const productOptions: SelectOption[] = products.map((product) => ({ value: String(product.id), label: product.name }));
  const employeeOptions: SelectOption[] = employees.map((employee) => ({ value: String(employee.id), label: employee.fullName }));
  const productName = (id: number) => products.find((product) => product.id === id)?.name ?? 'Продукция';
  const rawMaterialName = (id: number) => rawMaterials.find((material) => material.id === id)?.name ?? 'Сырьё';
  const employeeName = (id: number) => employees.find((employee) => employee.id === id)?.fullName ?? 'Сотрудник';

  const selectedProductId = Number(draft.productId);
  const selectedRecipe = useMemo(
    () => ingredients.filter((ingredient) => ingredient.productId === selectedProductId),
    [ingredients, selectedProductId],
  );

  const openCreate = () => {
    setDraft(createDraft(products, employees));
    setIsModalOpen(true);
  };

  const submitManufacturing = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setIsSaving(true);
      await onCreate({
        date: draft.date,
        employeeId: Number(draft.employeeId),
        productId: Number(draft.productId),
        quantity: Number(draft.quantity),
      });
      setIsModalOpen(false);
      notify('success', 'Производство продукции успешно добавлено');
    } catch (error) {
      notify('error', 'Ошибка производства продукции', error instanceof Error ? error.message : String(error));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <PageIntro
        actions={
          <Button icon={<Plus size={16} />} onClick={openCreate}>
            Добавить производство
          </Button>
        }
        description="Производство проводится через backend API и SQL Server. После успеха сырьё и готовая продукция перечитываются из базы."
        title="Производство продукции"
      />

      <div className="mb-6 grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-[0_18px_60px_rgba(119,92,104,0.12)] backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#f4efff] text-[#7b5cc7]">
              <Factory size={20} />
            </div>
            <div>
              <p className="text-sm text-[#8d7b83]">Всего произведено</p>
              <p className="text-2xl font-semibold text-[#3f3038]">
                {formatNumber(manufacturing.reduce((sum, item) => sum + item.quantity, 0))} ед.
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-[0_18px_60px_rgba(119,92,104,0.12)] backdrop-blur-xl">
          <div className="mb-3 flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#fff0f3] text-[#b36b72]">
              <FlaskConical size={18} />
            </div>
            <div>
              <p className="font-semibold text-[#3f3038]">Рецептура выбранного продукта</p>
              <p className="text-sm text-[#8d7b83]">{productName(selectedProductId)}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedRecipe.map((ingredient) => (
              <Badge key={ingredient.id} tone="champagne">
                {rawMaterialName(ingredient.rawMaterialId)} · {formatNumber(ingredient.quantity)}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <DataTable
        columns={[
          { header: 'ID', render: (record) => record.id },
          {
            header: 'Продукция',
            render: (record) => <Badge tone="violet">{productName(record.productId)}</Badge>,
            searchValue: (record) => productName(record.productId),
          },
          { header: 'Количество', render: (record) => formatNumber(record.quantity) },
          { header: 'Дата', render: (record) => formatDate(record.date) },
          { header: 'Сотрудник', render: (record) => employeeName(record.employeeId), searchValue: (record) => employeeName(record.employeeId) },
        ]}
        emptyText="Производство продукции ещё не добавлено"
        rows={manufacturing}
        searchPlaceholder="Искать продукцию, сотрудника или дату..."
        title="Таблица производства продукции"
      />

      <Modal
        description="Операция будет выполнена на backend и сохранена в SQL Server."
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Новый выпуск продукции"
      >
        <form className="grid gap-4" onSubmit={submitManufacturing}>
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
            <Button icon={<Sparkles size={16} />} type="submit">
              {isSaving ? 'Сохранение...' : 'Произвести продукцию'}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
};
