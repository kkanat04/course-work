import { useState, type FormEvent } from 'react';
import { Pencil, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { Button } from '../components/Button';
import { DataTable } from '../components/DataTable';
import { FormInput, SelectInput, TextAreaInput } from '../components/FormControls';
import { Modal } from '../components/Modal';
import { PageIntro } from '../components/PageIntro';
import { LoadingSkeleton } from '../components/Skeleton';
import type { Column, SelectOption } from '../types';

type FieldType = 'date' | 'number' | 'select' | 'text' | 'textarea';

export interface EntityField<T extends { id: number }> {
  defaultValue?: string;
  key: Extract<keyof T, string>;
  label: string;
  options?: SelectOption[];
  placeholder?: string;
  type?: FieldType;
  valueType?: 'number' | 'string';
}

interface EntityPageProps<T extends { id: number }> {
  columns: Column<T>[];
  description: string;
  emptyText?: string;
  error?: string | null;
  fields: EntityField<T>[];
  isLoading?: boolean;
  notify: (type: 'success' | 'error' | 'info', title: string, description?: string) => void;
  onCreate: (values: Omit<T, 'id'>) => Promise<void>;
  onDelete: (row: T) => Promise<void>;
  onRefresh?: () => Promise<void>;
  onUpdate: (id: number, values: Partial<Omit<T, 'id'>>) => Promise<void>;
  rows: T[];
  searchPlaceholder?: string;
  title: string;
}

const draftFromRow = <T extends { id: number }>(fields: EntityField<T>[], row?: T) =>
  Object.fromEntries(
    fields.map((field) => {
      const value = row ? row[field.key] : field.defaultValue ?? '';
      return [field.key, String(value ?? '')];
    }),
  );

const valuesFromDraft = <T extends { id: number }>(fields: EntityField<T>[], draft: Record<string, string>) =>
  Object.fromEntries(
    fields.map((field) => {
      const value = draft[field.key] ?? '';
      const shouldParseNumber = field.type === 'number' || field.valueType === 'number';
      return [field.key, shouldParseNumber ? Number(value) : value];
    }),
  );

export const EntityPage = <T extends { id: number }>({
  columns,
  description,
  emptyText,
  error,
  fields,
  isLoading = false,
  notify,
  onCreate,
  onDelete,
  onRefresh,
  onUpdate,
  rows,
  searchPlaceholder,
  title,
}: EntityPageProps<T>) => {
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const modalTitle = editingId ? `Редактировать: ${title}` : `Добавить: ${title}`;

  const openAddModal = () => {
    setDraft(draftFromRow(fields));
    setEditingId(null);
    setIsModalOpen(true);
  };

  const openEditModal = (row: T) => {
    setDraft(draftFromRow(fields, row));
    setEditingId(row.id);
    setIsModalOpen(true);
  };

  const deleteRow = async (row: T) => {
    try {
      await onDelete(row);
      notify('info', 'Запись удалена');
    } catch (deleteError) {
      notify('error', 'Ошибка удаления', deleteError instanceof Error ? deleteError.message : String(deleteError));
    }
  };

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setIsSaving(true);
      const values = valuesFromDraft(fields, draft);

      if (editingId) {
        await onUpdate(editingId, values as Partial<Omit<T, 'id'>>);
        notify('success', 'Запись обновлена');
      } else {
        await onCreate(values as Omit<T, 'id'>);
        notify('success', 'Запись добавлена');
      }

      setIsModalOpen(false);
    } catch (saveError) {
      notify('error', 'Ошибка сохранения', saveError instanceof Error ? saveError.message : String(saveError));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <PageIntro
        actions={
          <div className="flex flex-wrap gap-2">
            {onRefresh ? (
              <Button icon={<RotateCcw size={16} />} onClick={() => void onRefresh()} variant="secondary">
                Обновить
              </Button>
            ) : null}
            <Button icon={<Plus size={16} />} onClick={openAddModal}>
              Добавить
            </Button>
          </div>
        }
        description={description}
        title={title}
      />

      {error ? (
        <div className="mb-5 rounded-lg border border-[#f1b6b6] bg-[#fff2f2]/80 p-4 text-sm text-[#934048]">
          {error}
        </div>
      ) : null}

      {isLoading ? (
        <LoadingSkeleton />
      ) : (
        <DataTable
          actions={(row) => (
            <div className="flex justify-end gap-2">
              <Button icon={<Pencil size={15} />} onClick={() => openEditModal(row)} variant="secondary">
                Редактировать
              </Button>
              <Button icon={<Trash2 size={15} />} onClick={() => void deleteRow(row)} variant="danger">
                Удалить
              </Button>
            </div>
          )}
          columns={columns}
          emptyText={emptyText}
          rows={rows}
          searchPlaceholder={searchPlaceholder}
          title={title}
        />
      )}

      <Modal
        description="Форма отправляет данные в backend API. После успешной операции таблица обновляется из SQL Server."
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalTitle}
      >
        <form className="grid gap-4" onSubmit={submitForm}>
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => {
              const value = draft[field.key] ?? '';
              const onChange = (nextValue: string) => setDraft((current) => ({ ...current, [field.key]: nextValue }));

              if (field.type === 'select') {
                return (
                  <SelectInput
                    key={field.key}
                    label={field.label}
                    onChange={(event) => onChange(event.target.value)}
                    options={field.options ?? []}
                    required
                    value={value}
                  />
                );
              }

              if (field.type === 'textarea') {
                return (
                  <div className="sm:col-span-2" key={field.key}>
                    <TextAreaInput
                      label={field.label}
                      onChange={(event) => onChange(event.target.value)}
                      placeholder={field.placeholder}
                      required
                      value={value}
                    />
                  </div>
                );
              }

              return (
                <FormInput
                  key={field.key}
                  label={field.label}
                  min={field.type === 'number' ? 0 : undefined}
                  onChange={(event) => onChange(event.target.value)}
                  placeholder={field.placeholder}
                  required
                  step={field.type === 'number' ? '0.01' : undefined}
                  type={field.type ?? 'text'}
                  value={value}
                />
              );
            })}
          </div>

          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
            <Button onClick={() => setIsModalOpen(false)} variant="secondary">
              Отмена
            </Button>
            <Button type="submit">{isSaving ? 'Сохранение...' : editingId ? 'Сохранить' : 'Добавить запись'}</Button>
          </div>
        </form>
      </Modal>
    </>
  );
};
