import { useCallback, useMemo } from 'react';
import { Badge } from '../components/Badge';
import type { EntityField } from '../pages/EntityPage';
import type {
  Column,
  Employee,
  Ingredient,
  Position,
  Product,
  RawMaterial,
  SelectOption,
  Unit,
} from '../types';
import { formatCurrency, formatNumber } from '../utils/formatters';

interface EntityPageConfig<T extends { id: number }> {
  columns: Column<T>[];
  description: string;
  fields: EntityField<T>[];
  searchPlaceholder?: string;
  title: string;
}

interface UseEntityPageConfigData {
  positions: Position[];
  products: Product[];
  rawMaterials: RawMaterial[];
  units: Unit[];
}

export const useEntityPageConfig = ({
  positions,
  products,
  rawMaterials,
  units,
}: UseEntityPageConfigData) => {
  const unitOptions: SelectOption[] = useMemo(
    () => units.map((unit) => ({ value: String(unit.id), label: unit.name })),
    [units],
  );

  const productOptions: SelectOption[] = useMemo(
    () => products.map((product) => ({ value: String(product.id), label: product.name })),
    [products],
  );

  const materialOptions: SelectOption[] = useMemo(
    () => rawMaterials.map((material) => ({ value: String(material.id), label: material.name })),
    [rawMaterials],
  );

  const positionOptions: SelectOption[] = useMemo(
    () => positions.map((position) => ({ value: String(position.id), label: position.title })),
    [positions],
  );

  const unitName = useCallback(
    (id: number) => units.find((unit) => unit.id === id)?.name ?? 'ед.',
    [units],
  );

  const productName = useCallback(
    (id: number) => products.find((product) => product.id === id)?.name ?? 'Продукция',
    [products],
  );

  const rawMaterialName = useCallback(
    (id: number) => rawMaterials.find((material) => material.id === id)?.name ?? 'Сырьё',
    [rawMaterials],
  );

  const positionTitle = useCallback(
    (id: number) => positions.find((position) => position.id === id)?.title ?? 'Должность',
    [positions],
  );

  const rawMaterialsConfig: EntityPageConfig<RawMaterial> = useMemo(
    () => ({
      columns: [
        { header: 'ID', render: (row) => row.id },
        {
          header: 'Наименование',
          render: (row) => <Badge tone="rose">{row.name}</Badge>,
          searchValue: (row) => row.name,
        },
        {
          header: 'Единица измерения',
          render: (row) => unitName(row.unitId),
          searchValue: (row) => unitName(row.unitId),
        },
        { header: 'Количество', render: (row) => formatNumber(row.quantity) },
        { header: 'Сумма', render: (row) => formatCurrency(row.amount) },
      ],
      description:
        'Склад сырья для производства хайлайтеров: пигменты, базы, ароматизаторы и упаковка.',
      fields: [
        { key: 'name', label: 'Наименование', placeholder: 'mica powder' },
        {
          key: 'unitId',
          label: 'Единица измерения',
          options: unitOptions,
          type: 'select',
          valueType: 'number',
        },
        { key: 'quantity', label: 'Количество', type: 'number' },
        { key: 'amount', label: 'Сумма', type: 'number' },
      ],
      searchPlaceholder: 'Искать сырьё или единицу измерения...',
      title: 'Сырьё',
    }),
    [unitName, unitOptions],
  );

  const productsConfig: EntityPageConfig<Product> = useMemo(
    () => ({
      columns: [
        { header: 'ID', render: (row) => row.id },
        {
          header: 'Наименование',
          render: (row) => <Badge tone="violet">{row.name}</Badge>,
          searchValue: (row) => row.name,
        },
        {
          header: 'Единица измерения',
          render: (row) => unitName(row.unitId),
          searchValue: (row) => unitName(row.unitId),
        },
        { header: 'Количество', render: (row) => formatNumber(row.quantity) },
        { header: 'Сумма', render: (row) => formatCurrency(row.amount) },
      ],
      description:
        'Готовая продукция предприятия: отдельные хайлайтеры и палетки, готовые к продаже.',
      fields: [
        {
          key: 'name',
          label: 'Наименование',
          placeholder: 'Pearl Glow Highlighter',
        },
        {
          key: 'unitId',
          label: 'Единица измерения',
          options: unitOptions,
          type: 'select',
          valueType: 'number',
        },
        { key: 'quantity', label: 'Количество', type: 'number' },
        { key: 'amount', label: 'Сумма', type: 'number' },
      ],
      searchPlaceholder: 'Искать продукцию...',
      title: 'Готовая продукция',
    }),
    [unitName, unitOptions],
  );

  const unitsConfig: EntityPageConfig<Unit> = useMemo(
    () => ({
      columns: [
        { header: 'ID', render: (row) => row.id },
        {
          header: 'Наименование',
          render: (row) => <Badge tone="champagne">{row.name}</Badge>,
          searchValue: (row) => row.name,
        },
      ],
      description:
        'Справочник единиц измерения для сырья, готовой продукции и рецептур.',
      fields: [{ key: 'name', label: 'Наименование', placeholder: 'упаковка' }],
      title: 'Единицы измерения',
    }),
    [],
  );

  const positionsConfig: EntityPageConfig<Position> = useMemo(
    () => ({
      columns: [
        { header: 'ID', render: (row) => row.id },
        {
          header: 'Должность',
          render: (row) => <Badge tone="pearl">{row.title}</Badge>,
          searchValue: (row) => row.title,
        },
      ],
      description: 'Справочник должностей для сотрудников предприятия.',
      fields: [
        {
          key: 'title',
          label: 'Должность',
          placeholder: 'оператор производства',
        },
      ],
      title: 'Должности',
    }),
    [],
  );

  const employeesConfig: EntityPageConfig<Employee> = useMemo(
    () => ({
      columns: [
        { header: 'ID', render: (row) => row.id },
        {
          header: 'ФИО',
          render: (row) => row.fullName,
          searchValue: (row) => row.fullName,
        },
        {
          header: 'Должность',
          render: (row) => <Badge tone="champagne">{positionTitle(row.positionId)}</Badge>,
          searchValue: (row) => positionTitle(row.positionId),
        },
        { header: 'Оклад', render: (row) => formatCurrency(row.salary) },
        {
          header: 'Адрес',
          render: (row) => row.address,
          searchValue: (row) => row.address,
        },
        {
          header: 'Телефон',
          render: (row) => row.phone,
          searchValue: (row) => row.phone,
        },
      ],
      description:
        'Сотрудники косметического производства, участвующие в закупках, продажах и выпуске продукции.',
      fields: [
        { key: 'fullName', label: 'ФИО', placeholder: 'Алия Нуртаева' },
        {
          key: 'positionId',
          label: 'Должность',
          options: positionOptions,
          type: 'select',
          valueType: 'number',
        },
        { key: 'salary', label: 'Оклад', type: 'number' },
        {
          key: 'address',
          label: 'Адрес',
          placeholder: 'г. Алматы, ул. Абая 42',
        },
        { key: 'phone', label: 'Телефон', placeholder: '+7 701 000 00 00' },
      ],
      title: 'Сотрудники',
    }),
    [positionOptions, positionTitle],
  );

  const ingredientsConfig: EntityPageConfig<Ingredient> = useMemo(
    () => ({
      columns: [
        { header: 'ID', render: (row) => row.id },
        {
          header: 'Продукция',
          render: (row) => <Badge tone="violet">{productName(row.productId)}</Badge>,
          searchValue: (row) => productName(row.productId),
        },
        {
          header: 'Сырьё',
          render: (row) => <Badge tone="rose">{rawMaterialName(row.rawMaterialId)}</Badge>,
          searchValue: (row) => rawMaterialName(row.rawMaterialId),
        },
        {
          header: 'Количество на единицу',
          render: (row) => formatNumber(row.quantity),
        },
      ],
      description:
        'Рецептуры: какое сырьё и в каком количестве нужно для производства одной единицы готовой продукции.',
      fields: [
        {
          key: 'productId',
          label: 'Продукция',
          options: productOptions,
          type: 'select',
          valueType: 'number',
        },
        {
          key: 'rawMaterialId',
          label: 'Сырьё',
          options: materialOptions,
          type: 'select',
          valueType: 'number',
        },
        { key: 'quantity', label: 'Количество на единицу', type: 'number' },
      ],
      title: 'Ингредиенты',
    }),
    [materialOptions, productName, productOptions, rawMaterialName],
  );

  return {
    employees: employeesConfig,
    ingredients: ingredientsConfig,
    positions: positionsConfig,
    products: productsConfig,
    rawMaterials: rawMaterialsConfig,
    units: unitsConfig,
  };
};
